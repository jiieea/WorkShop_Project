import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';

interface SignUpBody {
  email?: unknown;
  password?: unknown;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  signUp(@Body() body: SignUpBody) {
    if (typeof body?.email !== 'string' || !body.email.trim()) {
      throw new BadRequestException('An email is required');
    }

    if (typeof body.password !== 'string' || !body.password) {
      throw new BadRequestException('A password is required');
    }

    return this.authService.signUp(body.email, body.password);
  }
}
