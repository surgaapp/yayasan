import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PaymentMethod } from '@prisma/client';

interface CreatePaymentArgs {
  invoiceNumber: string;
  amount: number;
  donorName: string;
  donorEmail?: string;
  donorPhone?: string;
  method: PaymentMethod;
}

interface CreatePaymentResult {
  paymentReference: string;
  paymentUrl?: string;
  rawResponse: unknown;
}

/**
 * Adapter untuk Midtrans, Xendit, Duitku.
 * Implementasi minimal — sesuaikan dengan dokumentasi resmi:
 *   Midtrans: https://docs.midtrans.com/reference/snap-api
 *   Xendit:   https://docs.xendit.co/
 *   Duitku:   https://docs.duitku.com/
 */
@Injectable()
export class PaymentGatewayService {
  private readonly logger = new Logger(PaymentGatewayService.name);

  async create(args: CreatePaymentArgs): Promise<CreatePaymentResult> {
    switch (args.method) {
      case PaymentMethod.MIDTRANS:
        return this.midtrans(args);
      case PaymentMethod.XENDIT:
        return this.xendit(args);
      case PaymentMethod.DUITKU:
        return this.duitku(args);
      case PaymentMethod.MANUAL_TRANSFER:
      case PaymentMethod.CASH:
      default:
        return { paymentReference: args.invoiceNumber, rawResponse: { method: 'manual' } };
    }
  }

  private async midtrans(a: CreatePaymentArgs): Promise<CreatePaymentResult> {
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const isProd = process.env.MIDTRANS_IS_PRODUCTION === 'true';
    if (!serverKey) throw new Error('MIDTRANS_SERVER_KEY belum diset');
    const url = isProd
      ? 'https://app.midtrans.com/snap/v1/transactions'
      : 'https://app.sandbox.midtrans.com/snap/v1/transactions';

    const res = await axios.post(
      url,
      {
        transaction_details: { order_id: a.invoiceNumber, gross_amount: a.amount },
        customer_details: { first_name: a.donorName, email: a.donorEmail, phone: a.donorPhone },
      },
      {
        auth: { username: serverKey, password: '' },
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      },
    );
    return {
      paymentReference: a.invoiceNumber,
      paymentUrl: res.data.redirect_url,
      rawResponse: res.data,
    };
  }

  private async xendit(a: CreatePaymentArgs): Promise<CreatePaymentResult> {
    const key = process.env.XENDIT_SECRET_KEY;
    if (!key) throw new Error('XENDIT_SECRET_KEY belum diset');
    const res = await axios.post(
      'https://api.xendit.co/v2/invoices',
      {
        external_id: a.invoiceNumber,
        amount: a.amount,
        payer_email: a.donorEmail,
        description: `Donasi ${a.invoiceNumber}`,
        success_redirect_url: `${process.env.NEXT_PUBLIC_SITE_URL}/donasi/selesai?inv=${a.invoiceNumber}`,
      },
      {
        auth: { username: key, password: '' },
        headers: { 'Content-Type': 'application/json' },
      },
    );
    return {
      paymentReference: res.data.id,
      paymentUrl: res.data.invoice_url,
      rawResponse: res.data,
    };
  }

  private async duitku(a: CreatePaymentArgs): Promise<CreatePaymentResult> {
    const merchantCode = process.env.DUITKU_MERCHANT_CODE;
    const apiKey = process.env.DUITKU_API_KEY;
    const isProd = process.env.DUITKU_IS_PRODUCTION === 'true';
    if (!merchantCode || !apiKey) throw new Error('Duitku credentials belum diset');
    const url = isProd
      ? 'https://passport.duitku.com/webapi/api/merchant/v2/inquiry'
      : 'https://sandbox.duitku.com/webapi/api/merchant/v2/inquiry';

    const { createHash } = await import('crypto');
    const signature = createHash('md5')
      .update(merchantCode + a.invoiceNumber + a.amount + apiKey)
      .digest('hex');

    const res = await axios.post(url, {
      merchantCode,
      paymentAmount: a.amount,
      merchantOrderId: a.invoiceNumber,
      productDetails: `Donasi Cahaya Addaroin ${a.invoiceNumber}`,
      email: a.donorEmail ?? 'donatur@cahayaaddaroin.or.id',
      customerVaName: a.donorName,
      phoneNumber: a.donorPhone,
      signature,
      callbackUrl: process.env.DUITKU_CALLBACK_URL,
      returnUrl: process.env.DUITKU_RETURN_URL,
    });

    return {
      paymentReference: res.data.reference,
      paymentUrl: res.data.paymentUrl,
      rawResponse: res.data,
    };
  }
}
