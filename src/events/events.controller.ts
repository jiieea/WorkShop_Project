import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  Get,
  Post,
  Patch,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { EventsService } from './events.service.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../roles/roles.guard.js';
import { Roles } from '../roles/roles.decorator.js';
import { CreateEventDto, CreateTicketTypeDto, UpdateEventDto } from '../models/events.model.js';

@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  // post new events
  @Post('/create')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('Admin')
  async create(@Body() createEventDto: CreateEventDto) {
    return this.events.create(createEventDto);
  }
  // get event
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getOneEvent(@Param('id') id: string) {
    return this.events.findOne(id);
  }

  //   add ticket types
  @Post('/ticket/:ticketId')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('Admin')
  async ticket(
    @Body(new ValidationPipe({ transform: true })) data: CreateTicketTypeDto,
    @Param('ticketId') ticketId: string,
  ) {
    return this.events.createTicket(ticketId, data);
  }

  //   List events
  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll() {
    return this.events.findAll();
  }

  @Patch(':ticketId')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('Admin')
  async update(@Param('ticketId') ticketId: string , @Body() updateEventDto: UpdateEventDto) {
    return this.events.update(ticketId , updateEventDto)
  }
}
