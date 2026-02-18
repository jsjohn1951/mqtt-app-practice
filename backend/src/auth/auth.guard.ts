import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Reflector } from '@nestjs/core';
import { IsPublic } from 'src/public/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const skip = this.reflector.getAllAndOverride<boolean>(IsPublic, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (skip) return true;

    const request = context.switchToHttp().getRequest();
	const access_token = request.cookies['access'];
	const refresh_token = request.cookies['refresh'];
    await this.authService.me(access_token).then((user) => {
		request.user = user;
		request.access_token = access_token;
		request.refresh_token = refresh_token;
	}).catch(() => {
      throw new UnauthorizedException('Not Authenticated');
    });
    return true;
  }
}

@Injectable()
export class AuthRefreshGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
	const refresh_token = request.cookies['refresh'];
    await this.authService.me(refresh_token).then((user) => {
		request.user = user;
		request.refresh_token = refresh_token;
	}).catch(() => {
      throw new UnauthorizedException('Not Authenticated');
    });
    return true;
  }
}
