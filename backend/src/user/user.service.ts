import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
const salt = 10;

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  private async updateUser(id: number, data: {}) {
    return await this.prisma.user.update({
      where: {
        id: id,
      },
      data: data,
    });
  }

  async validate(password: string, hash: string) {
    return await bcrypt.compare(password, hash);
  }

  async validateRefresh(id: number, token: string) {
    const user = await this.getUser({ id: id });
    return await bcrypt.compare(token, user.refresh_token);
  }

  async create(email: string, password: string) {
    return await this.prisma.user.create({
      data: {
        email: email,
        password: await bcrypt.hash(password, salt),
      },
    });
  }

  async getUser(where: {}) {
    return await this.prisma.user.findFirstOrThrow({
      where: where,
    });
  }

  async updateEmail(id: number, value: string) {
    const data = { email: value };
    return await this.updateUser(id, data);
  }

  async updatePassword(id: number, value: string) {
    const data = { password: await bcrypt.hash(value, salt) };
    return await this.updateUser(id, data);
  }

  async updateVerified(id: number, value: boolean) {
    const data = { verified: value };
    return await this.updateUser(id, data);
  }

  async updateIsLoggedIn(id: number, value: boolean) {
    const data = { is_logged_in: value };
    return await this.updateUser(id, data);
  }

  async updateRefreshToken(id: number, value: string) {
    const data = { refresh_token: await bcrypt.hash(value, salt) };
    return await this.updateUser(id, data);
  }

  async delete(email: string) {
    return await this.prisma.user.delete({
      where: {
        email: email,
      },
    });
  }
}
