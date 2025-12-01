import { IsNotEmpty, IsString, IsEmail, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'João Silva',
  })
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @IsString({ message: 'O nome deve ser um texto' })
  name: string;

  @ApiProperty({
    description: 'Email do usuário (deve ser único)',
    example: 'joao.silva@email.com',
  })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 6 caracteres)',
    example: 'senha123',
    minLength: 6,
  })
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  @IsString({ message: 'A senha deve ser um texto' })
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  password: string;

  @ApiProperty({
    description: 'Confirmação da senha (deve ser igual à senha)',
    example: 'senha123',
  })
  @IsNotEmpty({ message: 'A confirmação de senha é obrigatória' })
  @IsString({ message: 'A confirmação de senha deve ser um texto' })
  confirmPassword: string;

  @ApiProperty({
    description: 'Telefone do usuário',
    example: '(11) 98765-4321',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O telefone deve ser um texto' })
  phone?: string;

  @ApiProperty({
    description: 'ID da conta à qual o usuário pertence (opcional para usuários normais, obrigatório para superadmin)',
    example: 1,
    required: false,
  })
  @IsOptional()
  accountId?: number;

  @ApiProperty({
    description: 'Papel do usuário na conta',
    example: 'member',
    enum: ['owner', 'admin', 'member'],
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O papel deve ser um texto' })
  role?: string;
}
