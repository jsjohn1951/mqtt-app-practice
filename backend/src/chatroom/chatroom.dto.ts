import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

export class MessageDto {
  @ApiProperty()
  @IsNumber()
  id: number;

  @ApiProperty()
  @IsDate()
  timestamp: Date;

  @ApiProperty()
  @IsNumber()
  chatroomId: number;

  @ApiProperty()
  @IsNumber()
  sender_id: number;

  @ApiProperty()
  @IsString()
  content: string;

  @ApiProperty()
  @IsString()
  content_type: string;
}

export class ChatroomUsersDto {
  @ApiProperty()
  @IsNumber()
  id: number;

  @ApiProperty()
  @IsBoolean()
  verified: boolean;

  @ApiProperty()
  @IsBoolean()
  is_logged_in: boolean;
}

export class ChatroomInitDto {
  @ApiProperty()
  @IsNumber()
  id: number
}

export class ChatroomDto {
  @ApiProperty()
  @IsNumber()
  id: number;

  @ApiProperty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MessageDto)
  messages: MessageDto[];

  @ApiProperty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChatroomUsersDto)
  users: ChatroomUsersDto[];
}
