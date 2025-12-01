import { Injectable, NotFoundException, BadRequestException, Inject, forwardRef } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { CreateAccountWithOwnerDto } from './dto/create-account-with-owner.dto';
import { Account } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class AccountsService {
  constructor(
    private prisma: PrismaService,
    @Inject(forwardRef(() => AuthService))
    private authService: AuthService,
  ) {}

  async create(createAccountDto: CreateAccountDto): Promise<Account> {
    return await this.prisma.account.create({
      data: createAccountDto,
    });
  }

  async createWithOwner(createAccountWithOwnerDto: CreateAccountWithOwnerDto) {
    if (createAccountWithOwnerDto.ownerPassword !== createAccountWithOwnerDto.ownerConfirmPassword) {
      throw new BadRequestException('As senhas não coincidem');
    }

    const passwordHash = await bcrypt.hash(createAccountWithOwnerDto.ownerPassword, 10);

    return await this.prisma.$transaction(async (tx) => {
      // Criar a conta
      const account = await tx.account.create({
        data: {
          name: createAccountWithOwnerDto.accountName,
          domain: createAccountWithOwnerDto.domain,
        },
      });

      // Criar o primeiro usuário como owner
      const owner = await tx.user.create({
        data: {
          name: createAccountWithOwnerDto.ownerName,
          email: createAccountWithOwnerDto.ownerEmail,
          password: passwordHash,
          phone: createAccountWithOwnerDto.ownerPhone,
          accountId: account.id,
          role: 'owner',
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          createdAt: true,
        },
      });

      // Gerar tokens automaticamente para o owner
      const authResponse = await this.authService.generateTokensForUser(owner.id, owner.email, tx);

      return {
        account: {
          id: account.id,
          name: account.name,
          domain: account.domain,
          plan: account.plan,
          createdAt: account.createdAt,
        },
        owner,
        accessToken: authResponse.accessToken,
        refreshToken: authResponse.refreshToken,
        user: authResponse.user,
      };
    });
  }

  async findAll(): Promise<Account[]> {
    return await this.prisma.account.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: { createdAt: 'desc' },
      include: {
        users: {
          where: {
            deletedAt: null,
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async findOne(id: number): Promise<Account> {
    const account = await this.prisma.account.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        users: {
          where: {
            deletedAt: null,
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            phone: true,
            createdAt: true,
          },
        },
      },
    });
    if (!account) {
      throw new NotFoundException(`Conta com ID ${id} não encontrada`);
    }
    return account;
  }

  async update(id: number, updateAccountDto: UpdateAccountDto): Promise<Account> {
    await this.findOne(id);

    return await this.prisma.account.update({
      where: { id },
      data: updateAccountDto,
    });
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);

    await this.prisma.account.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}

