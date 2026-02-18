import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';
import { UtilityModule } from 'src/utility/utility.module';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard, AuthRefreshGuard } from './auth.guard';

@Module({
  imports: [UserModule, UtilityModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    AuthRefreshGuard,
  ],
})
export class AuthModule {}
