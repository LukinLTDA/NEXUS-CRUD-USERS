import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAccountDto {
  @ApiProperty({
    description: 'Nome da conta',
    example: 'Minha Empresa LTDA',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O nome deve ser um texto' })
  name?: string;

  @ApiProperty({
    description: 'Domínio da conta (deve ser único)',
    example: 'minhaempresa',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O domínio deve ser um texto' })
  domain?: string;

  @ApiProperty({
    description: 'Plano da conta',
    example: 'pro',
    required: false,
    enum: ['free', 'pro', 'enterprise'],
  })
  @IsOptional()
  @IsString({ message: 'O plano deve ser um texto' })
  plan?: string;
}

