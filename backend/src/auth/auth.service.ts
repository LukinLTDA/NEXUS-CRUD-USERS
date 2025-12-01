import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    if (!user || user.deletedAt) {
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email ou senha inválidos');
    }

    const accessToken = this.generateAccessToken(user.id, user.email, user.role);
    const refreshToken = await this.generateRefreshToken(user.id);

    return {
      accessToken,
      refreshToken: refreshToken.token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || undefined,
        accountId: user.accountId,
        role: user.role,
      },
    };
  }

  async refreshToken(refreshToken: string): Promise<AuthResponseDto> {
    const tokenRecord = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!tokenRecord) {
      throw new UnauthorizedException('Refresh token inválido');
    }

    if (tokenRecord.expiresAt < new Date()) {
      await this.prisma.refreshToken.delete({
        where: { id: tokenRecord.id },
      });
      throw new UnauthorizedException('Refresh token expirado');
    }

    if (tokenRecord.user.deletedAt) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    const accessToken = this.generateAccessToken(tokenRecord.userId, tokenRecord.user.email, tokenRecord.user.role);
    const newRefreshToken = await this.generateRefreshToken(tokenRecord.userId);

    await this.prisma.refreshToken.delete({
      where: { id: tokenRecord.id },
    });

    return {
      accessToken,
      refreshToken: newRefreshToken.token,
      user: {
        id: tokenRecord.user.id,
        name: tokenRecord.user.name,
        email: tokenRecord.user.email,
        phone: tokenRecord.user.phone || undefined,
        accountId: tokenRecord.user.accountId,
        role: tokenRecord.user.role,
      },
    };
  }

  async logout(refreshToken: string): Promise<void> {
    await this.prisma.refreshToken.deleteMany({
      where: { token: refreshToken },
    });
  }

  private generateAccessToken(userId: number, email: string, role?: string): string {
    const payload = { sub: userId, email, role };
    return this.jwtService.sign(payload, {
      expiresIn: '1h',
    });
  }

  private async generateRefreshToken(
    userId: number,
    prismaClient?: PrismaService | Prisma.TransactionClient,
  ): Promise<{ token: string; id: number }> {
    const prisma = prismaClient ?? this.prisma;
    const token = randomBytes(64).toString('hex');
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const refreshToken = await prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt,
      },
    });

    return { token: refreshToken.token, id: refreshToken.id };
  }

  async validateUser(userId: number | string) {
    // Garantir que userId é um número
    const userIdNumber = typeof userId === 'string' ? parseInt(userId, 10) : userId;
    
    if (isNaN(userIdNumber)) {
      return null;
    }

    const user = await this.prisma.user.findUnique({
      where: {
        id: userIdNumber,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        deletedAt: true,
      },
    });


    // Verificar se o usuário existe e não foi deletado
    if (!user || user.deletedAt) {
      return null;
    }

    
    // Remover deletedAt do retorno
    const { deletedAt, ...userWithoutDeletedAt } = user;
    return userWithoutDeletedAt;
  }

  async generateTokensForUser(
    userId: number,
    email: string,
    prismaClient?: PrismaService | Prisma.TransactionClient,
  ): Promise<AuthResponseDto> {
    const prismaClientInstance = prismaClient ?? this.prisma;

    const user = await prismaClientInstance.user.findFirst({
      where: {
        id: userId,
        deletedAt: null,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    const accessToken = this.generateAccessToken(user.id, user.email, user.role);
    const refreshToken = await this.generateRefreshToken(user.id, prismaClientInstance);

    return {
      accessToken,
      refreshToken: refreshToken.token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || undefined,
        accountId: user.accountId,
        role: user.role,
      },
    };
  }

  async getMe(userId: number) {
    const user = await this.prisma.user.findFirst({
      where: {
        id: userId,
        deletedAt: null,
        account: {
          deletedAt: null,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        account: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || undefined,
      accountId: user.accountId,
      role: user.role,
      accountName: user.account?.name,
    };
  }
}

