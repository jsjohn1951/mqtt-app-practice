import {
  Body,
  Controller,
  Get,
  Post,
  HttpCode,
  Res,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { AuthDto, AuthMeDto, AuthRegResDto, AuthResultDto } from './auth.dto';
import { AuthService } from './auth.service';
import { Public } from 'src/public/public.decorator';
import { AuthRefreshGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(200)
  @Public()
  @Post('register')
  async register(@Body() input: AuthDto): Promise<AuthRegResDto> {
    return await this.authService.register(input);
  }

  @HttpCode(200)
  @Get('me')
  async me(@Req() request): Promise<AuthMeDto> {
    return request.user;
  }

  @HttpCode(200)
  @Public()
  @Post('login')
  async login(
    @Body() input: AuthDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResultDto> {
    const user = await this.authService.login(input);
    const options: {} = {
      httpOnly: true,
	  path: '/',
      sameSite: 'lax',
    };
    response.cookie('access', user.access_token, options);
    response.cookie('refresh', user.refresh_token, options);
    return user;
  }

  @HttpCode(200)
  @Public()
  @UseGuards(AuthRefreshGuard)
  @Post('refresh')
  async refresh(
    @Req() request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const {access_token, refresh_token } = await this.authService.refresh(
      request.user,
      request.refresh_token,
    );
	const options: {} = {
      httpOnly: true,
	  path: '/',
      sameSite: 'lax',
    };
	response.clearCookie('access');
	response.clearCookie('refresh');
	response.cookie('access', access_token, options);
	response.cookie('refresh', refresh_token, options);
	return 'access refreshed';
  }

  @HttpCode(200)
  @Post('logout')
  async logout(@Req() request, @Res({ passthrough: true }) response: Response) {
    await this.authService.logout(request.user);
    response.clearCookie('access');
    response.clearCookie('refresh');
    return 'Logout Successful';
  }
}
