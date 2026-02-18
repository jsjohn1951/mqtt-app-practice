import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ChatroomDto } from './chatroom.dto';
import { AuthMeDto } from 'src/auth/auth.dto';

@Injectable()
export class ChatroomService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreate(me: AuthMeDto, userId: number): Promise<ChatroomDto> {
    let room = await this.prisma.chatRoom.findFirst({
      where: {
        AND: [
          { users: { some: { id: me.id } } },
          { users: { some: { id: userId } } },
        ],
      },
      include: {
        users: {
          select: {
            id: true,
            verified: true,
            is_logged_in: true,
          },
        },
        messages: {
          take: 50,
          orderBy: { timestamp: 'asc' },
        },
      },
    });

    if (!room)
      room = await this.prisma.chatRoom.create({
        data: {
          users: {
            connect: [{ id: me.id }, { id: userId }],
          },
        },
        include: {
          users: {
            select: {
              id: true,
              verified: true,
              is_logged_in: true,
            },
          },
          messages: true,
        },
      });

    return room;
  }
}
