import { EventsService } from './events.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

describe('EventsService', () => {
  const prisma = {
    events: { findUnique: vi.fn(), create: vi.fn() },
    tICKETTYPES: { create: vi.fn() },
  };
  const service = new EventsService(prisma as unknown as PrismaService);

  beforeEach(() => vi.clearAllMocks());

  it('creates a ticket for the specified event with zero sold', async () => {
    prisma.events.findUnique.mockResolvedValue({ id: 'event-id' });
    const data = {
      name: 'VIP' as const,
      price: 100,
      quota: 20,
      SaleStart: new Date('2026-01-01'),
      SaleEnd: new Date('2026-02-01'),
    };
    await service.createTicket('event-id', data);
    expect(prisma.tICKETTYPES.create).toHaveBeenCalledWith({
      data: { ...data, eventsId: 'event-id', sold: 0 },
    });
  });

  it('rejects an invalid ticket name', async () => {
    await expect(service.createTicket('event-id', {
      name: 'Other' as 'VIP',
      price: 100,
      quota: 20,
      SaleStart: new Date('2026-01-01'),
      SaleEnd: new Date('2026-02-01'),
    })).rejects.toThrow('Ticket name must be Regular or VIP');
    expect(prisma.tICKETTYPES.create).not.toHaveBeenCalled();
  });
});

