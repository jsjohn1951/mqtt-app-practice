import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthDto, AuthResultDto, AuthRegResDto, AuthMeDto } from './auth.dto';
import { UserService } from 'src/user/user.service';
import { JwtUtilService } from 'src/utility/jwt.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userSerice: UserService,
    private readonly jwtUtil: JwtUtilService,
  ) {}

  async register(input: AuthDto): Promise<AuthRegResDto | null> {
    try {
      const { id, email } = await this.userSerice.create(
        input.email,
        input.password,
      );
      return {
        id: id,
        email: email,
      } as AuthRegResDto;
    } catch (err) {
      throw new UnauthorizedException();
    }
  }

  async me(access: string): Promise<AuthMeDto | null> {
    try {
      const { password, refresh_token, ...user } =
        await this.userSerice.getUser({
          id: await this.jwtUtil.rtnUserID(access),
        });
      return user;
    } catch (e) {
      throw new UnauthorizedException();
    }
  }

  async login(input: AuthDto): Promise<AuthResultDto | null> {
    try {
      const { id, email } = await this.jwtUtil.validatedUser(input);
      const access_token = await this.jwtUtil.genJwtPayload(
        { id: id, ...input },
        'access',
        { email: email },
      );

      //   UnHashed token
      const refresh = await this.jwtUtil.genJwtPayload(
        { id: id, ...input },
        'refresh',
      );

      await this.userSerice.updateIsLoggedIn(id, true);

      //   Exclude password and hashed password from user object
      const { password, refresh_token, ...user } =
        await this.userSerice.updateRefreshToken(id, refresh);

      return {
        access_token: access_token,
        refresh_token: refresh, // UnHashed token sent to frontend
        ...user,
      } as AuthResultDto;
    } catch (err) {
      throw new UnauthorizedException();
    }
  }

  async refresh(input: AuthMeDto, token: string) {
    const validity = await this.jwtUtil.validateRefresh(input, token);
    if (!validity) throw new UnauthorizedException();
    const access = await this.jwtUtil.genJwtPayload(input, 'access', {
      email: input.email,
    });

    //   UnHashed token
    const refresh = await this.jwtUtil.genJwtPayload(input, 'refresh');

    const { password, refresh_token, ...user } =
      await this.userSerice.updateRefreshToken(input.id, refresh);

    return {
      access_token: access,
      refresh_token: refresh,
    };
  }

  async logout(input: AuthMeDto) {
    await this.userSerice.updateIsLoggedIn(input.id, false);
  }
}
