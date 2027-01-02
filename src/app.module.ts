import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CommonModule } from './common/common.module.js';
import { SupabaseService } from './supabase/supabase.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { EventsModule } from './events/events.module.js';
import { AdminController } from './admin/admin.controller.js';
import { EventsService } from './events/events.service.js';

@Module({
  imports: [CommonModule],
  controllers: [AppController, AdminController],
  providers: [AppService, SupabaseService, PrismaService, EventsService],
})
export class AppModule {}
