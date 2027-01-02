import { EventsService } from './events.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

describe('EventsService CRUD', () => {
  const prisma = {
    events: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    tICKETTYPES: {
      findMany: vi.fn(),
      findFirst: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  };
  const service = new EventsService(prisma as unknown as PrismaService);
  const ticket = {
    id: 1,
    name: 'Regular',
    price: 75000,
    quota: 20,
    sold: 0,
    SaleStart: new Date('2027-02-19T09:00:00Z'),
    SaleEnd: new Date('2027-02-21T09:00:00Z'),
  };

  beforeEach(() => {
    vi.resetAllMocks();
    prisma.events.findUnique.mockResolvedValue({ id: 'event' });
    prisma.tICKETTYPES.findFirst.mockResolvedValue(ticket);
  });

  it('lists events with tickets', async () => {
    await service.findAll();
    expect(prisma.events.findMany).toHaveBeenCalledWith({ include: { ticketTypes: true } });
  });

  it('updates an event', async () => {
    await service.update('event', { nameEvent: 'Updated' });
    expect(prisma.events.update).toHaveBeenCalledWith({
      where: { id: 'event' }, data: { nameEvent: 'Updated' },
    });
  });

  it('lists tickets for the event', async () => {
    await service.listTickets('event');
    expect(prisma.tICKETTYPES.findMany).toHaveBeenCalledWith({ where: { eventsId: 'event' } });
  });

  it('retrieves, updates and deletes tickets within the event', async () => {
    await expect(service.findTicket('event', 1)).resolves.toEqual(ticket);
    await service.updateTicket('event', 1, { price: 80000 });
    expect(prisma.tICKETTYPES.update).toHaveBeenCalledWith({
      where: { id: 1, eventsId: 'event' }, data: { price: 80000 },
    });
    await service.removeTicket('event', 1);
    expect(prisma.tICKETTYPES.delete).toHaveBeenCalledWith({
      where: { id: 1, eventsId: 'event' },
    });
  });

  it('rejects a sale end before the sale start', async () => {
    await expect(service.updateTicket('event', 1, {
      SaleEnd: new Date('2027-02-18T09:00:00Z'),
    })).rejects.toThrow('Invalid ticket sale dates');
    expect(prisma.tICKETTYPES.update).not.toHaveBeenCalled();
  });
});
