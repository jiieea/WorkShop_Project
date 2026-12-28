import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Headers,
  Inject,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth.guard.js';
import { CurrentUser } from './auth.decorator.js';
import type { AuthUser } from './auth.decorator.js';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { CreateUserDto } from '../models/user.model.js';
import { PrismaService } from '../prisma/prisma.service.js';

interface UpdateBody {
  name?: string;
  phone?: string;
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  // signUp endpoint
  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signUp(@Body() body: CreateUserDto) {

    if (existEmail) {
      return('Email already exists');
    }
    if (typeof body?.email !== 'string' || !body.email.trim()) {
      throw new BadRequestException('An email is required');
    }

    if (typeof body.password !== 'string' || !body.password) {
      throw new BadRequestException('A password is required');
    }

    return this.authService.signUp(body.email, body.password);
  }

  //   update endpoint
  @Patch('update')
  @UseGuards(AuthGuard)
  update(
    @Body() body: UpdateBody,
    @Headers('authorization') authorization: string,
    @CurrentUser() user: AuthUser,
  ) {
    this.logger.info('Update endpoint execute..');
    const accessToken = authorization.slice('Bearer '.length).trim();
    return this.authService.update(body, accessToken, user);
  }
}
