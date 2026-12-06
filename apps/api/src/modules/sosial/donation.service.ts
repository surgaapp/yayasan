import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { PaymentGatewayService } from './payment-gateway.service';
import { DonationStatus, DonationType, PaymentMethod, Prisma } from '@prisma/client';

interface CreateDonationDto {
  donorName: string;
  donorEmail?: string;
  donorPhone?: string;
  isAnonymous?: boolean;
  type?: DonationType;
  campaignId?: string;
  amount: number;
  paymentMethod: PaymentMethod;
  message?: string;
  donorId?: string;
}

@Injectable()
export class DonationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pg: PaymentGatewayService,
  ) {}

  async create(dto: CreateDonationDto) {
    if (dto.amount <= 0) throw new BadRequestException('Nominal harus > 0');

    const invoiceNumber = `CA-${Date.now()}-${Math.floor(Math.random() * 9999)}`;
    const initialStatus =
      dto.paymentMethod === PaymentMethod.MANUAL_TRANSFER
        ? DonationStatus.WAITING_CONFIRMATION
        : DonationStatus.PENDING;

    let paymentReference: string | undefined;
    let paymentUrl: string | undefined;
    let rawWebhook: Prisma.JsonValue | undefined;

    if (
      dto.paymentMethod !== PaymentMethod.MANUAL_TRANSFER &&
      dto.paymentMethod !== PaymentMethod.CASH
    ) {
      const r = await this.pg.create({
        invoiceNumber,
        amount: dto.amount,
        donorName: dto.donorName,
        donorEmail: dto.donorEmail,
        donorPhone: dto.donorPhone,
        method: dto.paymentMethod,
      });
      paymentReference = r.paymentReference;
      paymentUrl = r.paymentUrl;
      rawWebhook = r.rawResponse as Prisma.JsonValue;
    }

    const donation = await this.prisma.donation.create({
      data: {
        invoiceNumber,
        donorId: dto.donorId,
        donorName: dto.donorName,
        donorEmail: dto.donorEmail,
        donorPhone: dto.donorPhone,
        isAnonymous: dto.isAnonymous ?? false,
        type: dto.type ?? DonationType.GENERAL,
        campaignId: dto.campaignId,
        amount: dto.amount,
        paymentMethod: dto.paymentMethod,
        paymentReference,
        status: initialStatus,
        message: dto.message,
        rawWebhook: rawWebhook ?? undefined,
        expiredAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    return { donation, paymentUrl };
  }

  list(opts: { page?: number; pageSize?: number; status?: DonationStatus; campaignId?: string }) {
    const page = opts.page ?? 1;
    const pageSize = Math.min(opts.pageSize ?? 20, 100);
    const where: Prisma.DonationWhereInput = {
      ...(opts.status && { status: opts.status }),
      ...(opts.campaignId && { campaignId: opts.campaignId }),
    };
    return this.prisma.$transaction([
      this.prisma.donation.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.donation.count({ where }),
    ]).then(([items, total]) => ({ items, total, page, pageSize }));
  }

  async confirmManual(id: string, proofUrl?: string) {
    const d = await this.prisma.donation.findUnique({ where: { id } });
    if (!d) throw new NotFoundException();
    return this.prisma.donation.update({
      where: { id },
      data: {
        status: DonationStatus.PAID,
        paidAt: new Date(),
        paymentProofUrl: proofUrl,
      },
    });
  }

  // Webhook handlers — sesuaikan dengan signature verification PG masing-masing
  async webhookMidtrans(payload: any) {
    const orderId = payload.order_id;
    const txStatus = payload.transaction_status;
    const status =
      txStatus === 'settlement' || txStatus === 'capture'
        ? DonationStatus.PAID
        : txStatus === 'expire'
        ? DonationStatus.EXPIRED
        : txStatus === 'cancel' || txStatus === 'deny'
        ? DonationStatus.FAILED
        : DonationStatus.PENDING;
    return this.prisma.donation.updateMany({
      where: { invoiceNumber: orderId },
      data: { status, paidAt: status === DonationStatus.PAID ? new Date() : undefined, rawWebhook: payload },
    });
  }

  async webhookXendit(payload: any) {
    const externalId = payload.external_id;
    const status = payload.status === 'PAID' ? DonationStatus.PAID : DonationStatus.PENDING;
    return this.prisma.donation.updateMany({
      where: { invoiceNumber: externalId },
      data: { status, paidAt: status === DonationStatus.PAID ? new Date() : undefined, rawWebhook: payload },
    });
  }

  async webhookDuitku(payload: any) {
    const orderId = payload.merchantOrderId;
    const status = payload.resultCode === '00' ? DonationStatus.PAID : DonationStatus.FAILED;
    return this.prisma.donation.updateMany({
      where: { invoiceNumber: orderId },
      data: { status, paidAt: status === DonationStatus.PAID ? new Date() : undefined, rawWebhook: payload },
    });
  }
}
