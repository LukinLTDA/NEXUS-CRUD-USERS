import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { AccountsService } from './accounts.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { CreateAccountWithOwnerDto } from './dto/create-account-with-owner.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('accounts')
@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar uma nova conta (requer autenticação de superadmin)' })
  @ApiResponse({ status: 201, description: 'Conta criada com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode criar contas' })
  @ApiBody({ type: CreateAccountDto })
  create(@Body() createAccountDto: CreateAccountDto) {
    return this.accountsService.create(createAccountDto);
  }

  @Post('with-owner')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar conta com o primeiro usuário (owner) - Requer autenticação de superadmin' })
  @ApiResponse({ status: 201, description: 'Conta e proprietário criados com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode criar contas' })
  @ApiBody({ type: CreateAccountWithOwnerDto })
  @ApiBearerAuth('JWT-auth')
  createWithOwner(@Body() createAccountWithOwnerDto: CreateAccountWithOwnerDto) {
    return this.accountsService.createWithOwner(createAccountWithOwnerDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Listar todas as contas (requer autenticação de superadmin)' })
  @ApiResponse({ status: 200, description: 'Lista de contas retornada com sucesso' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode listar contas' })
  findAll() {
    return this.accountsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Buscar uma conta por ID (requer autenticação de superadmin)' })
  @ApiParam({ name: 'id', description: 'ID da conta', example: 1 })
  @ApiResponse({ status: 200, description: 'Conta encontrada' })
  @ApiResponse({ status: 404, description: 'Conta não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode buscar contas' })
  findOne(@Param('id') id: string) {
    return this.accountsService.findOne(+id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Atualizar uma conta (requer autenticação de superadmin)' })
  @ApiParam({ name: 'id', description: 'ID da conta', example: 1 })
  @ApiResponse({ status: 200, description: 'Conta atualizada com sucesso' })
  @ApiResponse({ status: 404, description: 'Conta não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode atualizar contas' })
  @ApiBody({ type: UpdateAccountDto })
  update(@Param('id') id: string, @Body() updateAccountDto: UpdateAccountDto) {
    return this.accountsService.update(+id, updateAccountDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('superadmin')
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir uma conta (soft delete) (requer autenticação de superadmin)' })
  @ApiParam({ name: 'id', description: 'ID da conta', example: 1 })
  @ApiResponse({ status: 204, description: 'Conta excluída com sucesso' })
  @ApiResponse({ status: 404, description: 'Conta não encontrada' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - apenas superadmin pode excluir contas' })
  remove(@Param('id') id: string) {
    return this.accountsService.remove(+id);
  }
}

