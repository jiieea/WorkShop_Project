import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  UseGuards,
} from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { Roles } from '../roles/roles.decorator.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { EventsService } from '../events/events.service.js';
@Controller('admin')
export class AdminController {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
    private events: EventsService,
  ) {}
  //   get event ticket list
  @Get('event/:id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('Admin')
  async event(@Param('id') id: string) {
    return this.events.listTickets(id);
  }
}
