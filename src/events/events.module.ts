import { Module } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventsController } from './events.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SupabaseService } from '../supabase/supabase.service.js';

@Module({
  providers: [EventsService , PrismaService , SupabaseService],
  controllers: [EventsController]
})
export class EventsModule {}
