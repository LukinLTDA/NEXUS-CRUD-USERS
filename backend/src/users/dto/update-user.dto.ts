import { IsOptional, IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'João Silva',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser um texto' })
  name?: string;

  @ApiProperty({
    description: 'Email do usuário (deve ser único)',
    example: 'joao.silva@email.com',
    required: false,
  })
  @IsOptional()
  @IsEmail({}, { message: 'Email inválido' })
  email?: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 6 caracteres)',
    example: 'senha123',
    required: false,
    minLength: 6,
  })
  @IsOptional()
  @IsString({ message: 'A senha deve ser um texto' })
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres' })
  password?: string;

  @ApiProperty({
    description: 'Confirmação da senha (deve ser igual à senha)',
    example: 'senha123',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'A confirmação de senha deve ser um texto' })
  confirmPassword?: string;

  @ApiProperty({
    description: 'Telefone do usuário',
    example: '(11) 98765-4321',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O telefone deve ser um texto' })
  phone?: string;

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
