import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Criar um novo usuário na conta do usuário autenticado' })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - não é possível criar usuário em outra conta' })
  @ApiBody({ type: CreateUserDto })
  create(@Body() createUserDto: CreateUserDto, @Request() req) {
    const accountId = req.user?.accountId;
    const userRole = req.user?.role;

    if (!accountId) {
      throw new ForbiddenException('AccountId não encontrado no token');
    }

    // Superadmin pode especificar accountId diferente
    if (userRole !== 'superadmin') {
      // Usuários normais só podem criar na própria conta
      if (createUserDto.accountId && createUserDto.accountId !== accountId) {
        throw new ForbiddenException('Você não tem permissão para criar usuários em outra conta');
      }
      // Forçar o accountId da conta do usuário autenticado
      createUserDto.accountId = accountId;
    }
    // Superadmin pode manter o accountId especificado no body

    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os usuários da conta do usuário autenticado' })
  @ApiResponse({ status: 200, description: 'Lista de usuários retornada com sucesso' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  findAll(@Request() req) {
    const accountId = req.user?.accountId;
    const userRole = req.user?.role;

    if (!accountId) {
      throw new ForbiddenException('AccountId não encontrado no token');
    }

    // Superadmin pode listar usuários de todas as contas
    if (userRole === 'superadmin') {
      return this.usersService.findAll(); // Sem filtro de accountId
    }

    // Usuários normais só veem da própria conta
    return this.usersService.findAll(accountId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar um usuário por ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: 1 })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - usuário não pertence à sua conta' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(@Param('id') id: string, @Request() req) {
    const accountId = req.user?.accountId;
    const user = await this.usersService.findOne(+id);
    
    if (user.accountId !== accountId) {
      throw new ForbiddenException('Você não tem permissão para acessar este usuário');
    }
    
    return user;
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar um usuário' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: 1 })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - usuário não pertence à sua conta' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiBody({ type: UpdateUserDto })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @Request() req) {
    const accountId = req.user?.accountId;
    const userRole = req.user?.role;
    const user = await this.usersService.findOne(+id);

    // Superadmin pode atualizar qualquer usuário
    if (userRole !== 'superadmin' && user.accountId !== accountId) {
      throw new ForbiddenException('Você não tem permissão para atualizar este usuário');
    }

    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir um usuário' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: 1 })
  @ApiResponse({ status: 204, description: 'Usuário excluído com sucesso' })
  @ApiResponse({ status: 401, description: 'Não autorizado' })
  @ApiResponse({ status: 403, description: 'Acesso negado - usuário não pertence à sua conta' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id') id: string, @Request() req) {
    const accountId = req.user?.accountId;
    const userRole = req.user?.role;
    const user = await this.usersService.findOne(+id);

    // Superadmin pode excluir qualquer usuário
    if (userRole !== 'superadmin' && user.accountId !== accountId) {
      throw new ForbiddenException('Você não tem permissão para excluir este usuário');
    }

    return this.usersService.remove(+id);
  }
}