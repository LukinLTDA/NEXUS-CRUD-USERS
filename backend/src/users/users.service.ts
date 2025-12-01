import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
    if (createUserDto.password !== createUserDto.confirmPassword) {
      throw new BadRequestException('As senhas não coincidem');
    }

    // Garantir que accountId está definido (definido pelo controller)
    if (!createUserDto.accountId) {
      throw new BadRequestException('AccountId é obrigatório');
    }

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    const { confirmPassword, ...userData } = createUserDto;

    const user = await this.prisma.user.create({
      data: {
        ...userData,
        password: passwordHash,
        role: userData.role || 'member',
        accountId: createUserDto.accountId, // Garantir que é number
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        account: {
          select: {
            id: true,
            name: true,
            domain: true,
          },
        },
      },
    });

    return user;
  }

  async findAll(accountId?: number): Promise<Omit<User, 'password'>[]> {
    const where: any = {
      deletedAt: null,
    };

    if (accountId) {
      where.accountId = accountId;
    }

    return await this.prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        account: {
          select: {
            id: true,
            name: true,
            domain: true,
          },
        },
      },
    });
  }

  async findOne(id: number): Promise<Omit<User, 'password'>> {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        account: {
          select: {
            id: true,
            name: true,
            domain: true,
          },
        },
      },
    });
    if (!user) {
      throw new NotFoundException(`Usuário com ID ${id} não encontrado`);
    }
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<Omit<User, 'password'>> {
    await this.findOne(id);

    const { confirmPassword, password, ...restData } = updateUserDto;
    const updateData: any = { ...restData };

    if (password) {
      if (password !== confirmPassword) {
        throw new BadRequestException('As senhas não coincidem');
      }
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        accountId: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
        account: {
          select: {
            id: true,
            name: true,
            domain: true,
          },
        },
      },
    });

    return user;
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    
    await this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
