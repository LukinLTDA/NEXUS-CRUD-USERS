import { IsNotEmpty, IsString, IsOptional, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccountWithOwnerDto {
  @ApiProperty({
    description: 'Nome da conta',
    example: 'Minha Empresa LTDA',
  })
  @IsNotEmpty({ message: 'O nome da conta é obrigatório' })
  @IsString({ message: 'O nome deve ser um texto' })
  accountName: string;

  @ApiProperty({
    description: 'Domínio da conta (opcional, deve ser único)',
    example: 'minhaempresa',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O domínio deve ser um texto' })
  domain?: string;

  @ApiProperty({
    description: 'Nome completo do proprietário',
    example: 'João Silva',
  })
  @IsNotEmpty({ message: 'O nome do proprietário é obrigatório' })
  @IsString({ message: 'O nome deve ser um texto' })
  ownerName: string;

  @ApiProperty({
    description: 'Email do proprietário (deve ser único)',
    example: 'joao.silva@email.com',
  })
  @IsNotEmpty({ message: 'O email é obrigatório' })
  @IsEmail({}, { message: 'Email inválido' })
  ownerEmail: string;

  @ApiProperty({
    description: 'Senha do proprietário (mínimo 6 caracteres)',
    example: 'senha123',
    minLength: 6,
  })
  @IsNotEmpty({ message: 'A senha é obrigatória' })
  @IsString({ message: 'A senha deve ser um texto' })
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  ownerPassword: string;

  @ApiProperty({
    description: 'Confirmação da senha',
    example: 'senha123',
  })
  @IsNotEmpty({ message: 'A confirmação de senha é obrigatória' })
  @IsString({ message: 'A confirmação de senha deve ser um texto' })
  ownerConfirmPassword: string;

  @ApiProperty({
    description: 'Telefone do proprietário',
    example: '(11) 98765-4321',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O telefone deve ser um texto' })
  ownerPhone?: string;
}

