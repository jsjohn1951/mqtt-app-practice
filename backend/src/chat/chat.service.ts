import { Injectable } from '@nestjs/common';
import { MessageDto } from 'src/chatroom/chatroom.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { PaginationService } from 'src/utility/pagination.service';
import { PaginateOptions } from 'src/utility/utility.dto';
import { PaginateFunction } from 'src/utility/utility.interface';

@Injectable()
export class ChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pagination: PaginationService,
  ) {}

  private paginate: PaginateFunction = this.pagination.paginator({});

  async createMessage(payload: MessageDto) {
    const message = await this.prisma.message.create({
      data: {
        chatroomId: {
          connect: { chatroomId: payload.chatroomId },
        },
        ...payload,
      },
    });
    return message;
  }

  async getMessages(options: PaginateOptions) {
    const messages = await this.paginate(
      this.prisma.message,
      {
        where: {
          chatroomId: options.roomId
            ? Number.parseInt(options.roomId)
            : undefined,
          content: { startsWith: options.search, mode: 'insensitive' },
        },
      },
      options,
    );
    return messages;
  }
}
