import { Body, Controller, HttpCode, Post, Req } from '@nestjs/common';
import { ChatroomInitDto } from './chatroom.dto';
import { ChatroomService } from './chatroom.service';

@Controller('chatroom')
export class ChatroomController {
	constructor(private readonly chatroomService: ChatroomService) {}

	@HttpCode(200)
	@Post('/initialize')
	async initialize(@Req() request, @Body() data: ChatroomInitDto) {
		const room = await this.chatroomService.getOrCreate(request.user, data.id);
		return room;
	}
}
