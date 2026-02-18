import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AuthMeDto, AuthMeWithProfileDto } from 'src/auth/auth.dto';
import { ProfileDto } from './profile.dto';
import { PaginationService } from 'src/utility/pagination.service';
import {
  PaginateFunction,
  PaginatedResult,
} from 'src/utility/utility.interface';
import { PaginateOptions } from 'src/utility/utility.dto';

@Injectable()
export class ProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pagination: PaginationService,
  ) {}

  private paginate: PaginateFunction = this.pagination.paginator({});

  // Create
  async create(
    filePath: string | undefined,
    input: AuthMeDto,
    profile: ProfileDto,
  ): Promise<AuthMeWithProfileDto | null> {
    const user = await this.prisma.user.update({
      where: {
        id: input.id,
      },
      data: {
        profile: {
          create: { image: filePath ? `/${filePath}` : undefined, ...profile },
        },
      },
      include: {
        profile: true,
      },
    });
    return user;
  }

  // Read
  async read(input: AuthMeDto) {
    try {
      const profile = await this.prisma.profile.findUniqueOrThrow({
        where: {
          userId: input.id,
        },
      });
      return profile;
    } catch (e) {
      throw new NotFoundException();
    }
  }

  // Update
  async update(
    input: AuthMeDto,
    filePath: string | undefined,
    data: ProfileDto,
  ) {
    try {
      const profile = await this.prisma.profile.update({
        where: {
          userId: input.id,
        },
        data: { image: filePath ? `/${filePath}` : undefined, ...data },
      });
      return profile;
    } catch (e) {
      throw new NotFoundException();
    }
  }

  async all(options: PaginateOptions): Promise<PaginatedResult<any> | null> {
    try {
      const profiles = await this.paginate(
        this.prisma.profile,
        {
          where: {
            username: { startsWith: options.search, mode: 'insensitive' },
          },
        },
        options,
      );
      return profiles;
    } catch (e) {
      throw new NotFoundException();
    }
    return null;
  }
}
