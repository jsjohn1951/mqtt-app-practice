import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { UtilityModule } from 'src/utility/utility.module';

@Module({
  imports: [UtilityModule],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
