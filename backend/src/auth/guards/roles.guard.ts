import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './jwt-auth.guard';

@Injectable()
export class RolesGuard extends JwtAuthGuard {
  constructor(private reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Primeiro verifica se o JWT é válido
    const isAuthenticated = await super.canActivate(context);
    if (!isAuthenticated) {
      return false;
    }

    // Obtém os roles necessários da rota
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    // Se não há roles definidos, permite acesso
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Verifica se o usuário tem um dos roles necessários
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.role) {
      throw new ForbiddenException('Acesso negado: role não encontrado');
    }

    if (!requiredRoles.includes(user.role)) {
      throw new ForbiddenException('Acesso negado: role insuficiente');
    }

    return true;
  }
}
