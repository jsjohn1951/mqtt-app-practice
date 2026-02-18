import { Controller, Get, HttpCode, Query } from '@nestjs/common';
import { Ctx, EventPattern, MqttContext, Payload, Transport } from '@nestjs/microservices';
import { ChatService } from './chat.service';
import { PaginateOptions } from 'src/utility/utility.dto';

@Controller('chat')
export class ChatController {

	constructor(private readonly chatService: ChatService) {}

	@EventPattern('chat/+', Transport.MQTT)
	async handleMessage(@Payload() payload: any, @Ctx() context: MqttContext) {
		const message = await this.chatService.createMessage(payload);
		console.log('message:', message);
	}

	@HttpCode(200)
	@Get()
	async all(@Query() options: PaginateOptions) {
		const messages = await this.chatService.getMessages(options);
		return messages;
	}
}
