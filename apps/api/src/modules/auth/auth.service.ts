import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { randomBytes, createHash } from 'crypto';
import { PrismaService } from '../../common/prisma/prisma.service';
import { UserRole, UserStatus } from '@prisma/client';

interface RegisterDto {
  email?: string;
  phone?: string;
  password: string;
  fullName: string;
  role?: UserRole;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    if (!dto.email && !dto.phone) {
      throw new BadRequestException('Email atau nomor HP wajib diisi');
    }
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.email }, { phone: dto.phone }] },
    });
    if (existing) throw new ConflictException('Email atau nomor sudah terdaftar');

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        phone: dto.phone,
        passwordHash,
        fullName: dto.fullName,
        status: UserStatus.ACTIVE,
        roles: { create: [{ role: dto.role ?? UserRole.DONOR }] },
      },
      include: { roles: true },
    });
    return this.issueTokens(user.id, user.email, user.roles.map((r) => r.role));
  }

  async login(identifier: string, password: string, ua?: string, ip?: string) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: identifier }, { phone: identifier }] },
      include: { roles: true },
    });
    if (!user || !user.passwordHash) throw new UnauthorizedException('Kredensial tidak valid');
    if (user.status !== UserStatus.ACTIVE) throw new UnauthorizedException('Akun belum aktif / disuspend');

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Kredensial tidak valid');

    await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

    return this.issueTokens(
      user.id,
      user.email,
      user.roles.map((r) => r.role),
      ua,
      ip,
    );
  }

  async refresh(refreshToken: string, ua?: string, ip?: string) {
    const tokenHash = this.hashToken(refreshToken);
    const stored = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: { include: { roles: true } } },
    });
    if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token tidak valid');
    }
    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });
    return this.issueTokens(
      stored.userId,
      stored.user.email,
      stored.user.roles.map((r) => r.role),
      ua,
      ip,
    );
  }

  async logout(refreshToken: string) {
    const tokenHash = this.hashToken(refreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async me(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: { roles: true },
    });
  }

  private async issueTokens(
    userId: string,
    email: string | null | undefined,
    roles: UserRole[],
    ua?: string,
    ip?: string,
  ) {
    const accessToken = await this.jwt.signAsync({ sub: userId, email, roles });
    const refreshToken = randomBytes(48).toString('hex');
    const ttlDays = parseInt((process.env.JWT_REFRESH_TTL ?? '30d').replace('d', ''), 10);
    const expiresAt = new Date(Date.now() + ttlDays * 24 * 60 * 60 * 1000);
    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash: this.hashToken(refreshToken),
        userAgent: ua,
        ipAddress: ip,
        expiresAt,
      },
    });
    return { accessToken, refreshToken, expiresIn: 15 * 60 };
  }

  private hashToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }
}
