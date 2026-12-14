import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service.js';
import { RolesGuard } from './roles/roles.guard.js';
import * as authDecorator from './auth/auth.decorator.js';
import { CurrentUser } from './auth/auth.decorator.js';
import { AuthGuard } from './auth/auth.guard.js';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('me')
  @UseGuards(AuthGuard, RolesGuard)
  getHello(@CurrentUser() user: authDecorator.AuthUser) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    }
  }

  @Get()
  hello() {
    return 'Hello World!';
  }
}
