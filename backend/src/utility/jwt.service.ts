import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthDto, AuthMeDto, AuthRegResDto } from 'src/auth/auth.dto';
import { UserService } from 'src/user/user.service';

type tokenType = 'access' | 'refresh';

@Injectable()
export class JwtUtilService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async validatedUser(
    input: AuthDto,
  ): Promise<Omit<AuthDto, 'password'> | null> {
    const { password, ...user } = await this.userService.getUser({
      email: input.email,
    });
    const isAuthorized = await this.userService.validate(
      input.password,
      password,
    );
    if (isAuthorized) return user; // returns user without password
    return null; // null on error
  }

  async validateRefresh(
    input: AuthMeDto,
    token: string,
  ): Promise<boolean | null> {
    return await this.userService.validateRefresh(input.id, token);
  }

  async genJwtPayload(input: AuthRegResDto, type: tokenType, payload?: {}) {
    const tokenPayload = {
      sub: input.id,
      ...payload,
    };

    return await this.jwtService.signAsync(tokenPayload, {
      expiresIn: type === 'access' ? '2h' : '7d',
    });
  }

  async rtnUserID(token: string): Promise<number | null> {
    const { sub } = await this.jwtService.verify(token);
    if (sub) return sub;
    return null;
  }
}
