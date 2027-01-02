import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateUserDto, UpdateUserDto } from '../models/user.model.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Role } from '../generated/prisma/enums.js';
import { AuthUser } from './auth.decorator.js';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

@Injectable()
export class AuthService {
  constructor(
    private readonly supabaseService: SupabaseService,
    private readonly prismaService: PrismaService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  async signUp(email: string, password: string) {
    const normalizeEmail = email.trim().toLowerCase();

    const existEmail = await this.prismaService.profile.count({
      where: { email: { equals: normalizeEmail, mode: 'insensitive' } },
    });
    if (existEmail) throw new BadRequestException('email already exist');
    const { data, error } = await this.supabaseService.client.auth.signUp({
      email: email.trim(),
      password: password,
    });

    if (error) throw new BadRequestException(error.message);
    if (!data.user)
      throw new BadRequestException('Supabase did not return a user');

    if (data.user.identities?.length === 0)
      throw new BadRequestException('Email already exists');

    return {
      user: {
        id: data.user.id,
        email: data.user.email,
        emailConfirmedAt: data.user.email_confirmed_at ?? null,
      },
      session: data.session
        ? {
            accessToken: data.session.access_token,
            refreshToken: data.session.refresh_token,
            expiresAt: data.session.expires_at,
          }
        : null,
    };
  }

  //   update function
  async update(updateDto: UpdateUserDto, accessToken: string, user: AuthUser) {
    const { name, phone } = updateDto;
    const updatedUser = await this.supabaseService.updateCurrentUser(
      accessToken,
      {
        ...(phone !== undefined && { phone }),
        ...(name !== undefined && { data: { name } }),
      },
    );

    if (name !== undefined) {
      await this.prismaService.profile.upsert({
        where: { id: user.id },
        update: { name },
        create: {
          id: user.id,
          name,
          email: user.email,
          role: Role.User,
        },
      });
    }

    return updatedUser;
  }
}
