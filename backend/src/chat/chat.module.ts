import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { UtilityModule } from 'src/utility/utility.module';

@Module({
  imports: [UtilityModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
