import { IsNotEmpty, IsString, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAccountDto {
  @ApiProperty({
    description: 'Nome da conta',
    example: 'Minha Empresa LTDA',
  })
  @IsNotEmpty({ message: 'O nome da conta é obrigatório' })
  @IsString({ message: 'O nome deve ser um texto' })
  name: string;

  @ApiProperty({
    description: 'Domínio da conta (opcional, deve ser único)',
    example: 'minhaempresa',
    required: false,
  })
  @IsOptional()
  @IsString({ message: 'O domínio deve ser um texto' })
  domain?: string;
}

