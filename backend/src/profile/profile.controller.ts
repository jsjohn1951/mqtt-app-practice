import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  HttpCode,
  Query,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileDto } from './profile.dto';
import { PaginateOptions } from 'src/utility/utility.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @HttpCode(200)
  @Post('create')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/avatars',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `avatar-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
          return callback(new Error('Only image files are allowed!'), false);
        }
        callback(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: ProfileDto })
  async create(
    @UploadedFile() image: Express.Multer.File,
    @Body() input: ProfileDto,
    @Req() request,
  ) {
    const user = await this.profileService.create(
      image?.path,
      request.user,
      input,
    );
    return user;
  }

  @HttpCode(200)
  @Get('me')
  async get(@Req() request) {
    const profile = await this.profileService.read(request.user);
    return profile;
  }

  @HttpCode(200)
  @Get('all')
  async all(@Query() input: PaginateOptions) {
    const profiles = await this.profileService.all(input);
    return profiles;
  }

  @HttpCode(200)
  @Post('update')
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: './uploads/avatars',
        filename: (req, file, callback) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          callback(null, `avatar-${uniqueSuffix}${ext}`);
        },
      }),
      fileFilter: (req, file, callback) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
          return callback(new Error('Only image files are allowed!'), false);
        }
        callback(null, true);
      },
    }),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: ProfileDto })
  async update(@UploadedFile() image: Express.Multer.File, @Body() input: ProfileDto, @Req() request) {
    const profile = await this.profileService.update(request.user, image?.path, input);
    return profile;
  }
}
