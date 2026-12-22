import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { SupabaseService } from './supabase/supabase.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { EventsModule } from './events/events.module.js';

@Module({
  imports: [CommonModule, EventsModule],
  controllers: [AppController],
  providers: [AppService , PrismaService , SupabaseService],
})
export class AppModule {}
