import { Module } from '@nestjs/common';
import { JwtUtilService } from './jwt.service';
import { PaginationService } from './pagination.service';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    UserModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
    }),
  ],
  providers: [JwtUtilService, PaginationService],
  exports: [JwtUtilService, PaginationService],
})
export class UtilityModule {}
