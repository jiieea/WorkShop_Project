import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import type { STATUS } from '../generated/prisma/enums.js';

export type EventInput = {
  nameEvent: string;
  category: string;
  date: Date;
  description: string;
  poster?: string | null;
  status?: STATUS;
};

export type TicketInput = {
  name: 'Regular' | 'VIP';
  price: number;
  quota: number;
  SaleStart: Date;
  SaleEnd: Date;
};

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: EventInput) {
    return this.prisma.events.create({ data: { ...data, id: randomUUID() } });
  }

  findAll() {
    return this.prisma.events.findMany({ include: { ticketTypes: true } });
  }

  async findOne(id: string) {
    const event = await this.prisma.events.findUnique({
      where: { id },
      include: { ticketTypes: true },
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async update(id: string, data: Partial<EventInput>) {
    await this.findOne(id);
    return this.prisma.events.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const event = await tx.events.findUnique({ where: { id } });
      if (!event) throw new NotFoundException('Event not found');
      await tx.tICKETTYPES.deleteMany({ where: { eventsId: id } });
      return tx.events.delete({ where: { id } });
    });
  }

  async createTicket(eventId: string, data: TicketInput) {
    this.validateTicket(data);
    await this.findOne(eventId);
    return this.prisma.tICKETTYPES.create({
      data: { ...data, eventsId: eventId, sold: 0 },
    });
  }

  async listTickets(eventId: string) {
    await this.findOne(eventId);
    return this.prisma.tICKETTYPES.findMany({ where: { eventsId: eventId } });
  }

  async findTicket(eventId: string, ticketId: number) {
    const ticket = await this.prisma.tICKETTYPES.findFirst({
      where: { id: ticketId, eventsId: eventId },
    });
    if (!ticket) throw new NotFoundException('Ticket type not found');
    return ticket;
  }

  async updateTicket(eventId: string, ticketId: number, data: Partial<TicketInput>) {
    const current = await this.findTicket(eventId, ticketId);
    this.validateTicket({ ...current, ...data });
    return this.prisma.tICKETTYPES.update({
      where: { id: ticketId, eventsId: eventId },
      data,
    });
  }

  async removeTicket(eventId: string, ticketId: number) {
    await this.findTicket(eventId, ticketId);
    return this.prisma.tICKETTYPES.delete({
      where: { id: ticketId, eventsId: eventId },
    });
  }

  private validateTicket(data: { name: string; price: number; quota: number; sold?: number; SaleStart: Date; SaleEnd: Date }) {
    if (data.name !== 'Regular' && data.name !== 'VIP') {
      throw new BadRequestException('Ticket name must be Regular or VIP');
    }
    if (!Number.isSafeInteger(data.price) || data.price < 0 ||
        !Number.isSafeInteger(data.quota) || data.quota < (data.sold ?? 0)) {
      throw new BadRequestException('Invalid ticket price or quota');
    }
    if (!(data.SaleStart instanceof Date) || !(data.SaleEnd instanceof Date) ||
        !Number.isFinite(data.SaleStart.getTime()) || !Number.isFinite(data.SaleEnd.getTime()) ||
        data.SaleStart > data.SaleEnd) {
      throw new BadRequestException('Invalid ticket sale dates');
    }
  }
}
