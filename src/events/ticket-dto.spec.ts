import { ValidationPipe } from '@nestjs/common';
import { CreateTicketTypeDto } from '../models/events.model.js';

describe('ticket DTO transformation', () => {
  it('converts ISO sale dates to Date objects', async () => {
    const pipe = new ValidationPipe({ transform: true });
    const result = await pipe.transform({
      name: 'Regular',
      price: 75000,
      quota: 20,
      SaleStart: '2027-02-19T09:00:00.000Z',
      SaleEnd: '2027-02-21T09:00:00.000Z',
    }, { type: 'body', metatype: CreateTicketTypeDto });
    expect(result.SaleStart).toBeInstanceOf(Date);
    expect(result.SaleEnd).toBeInstanceOf(Date);
    expect(result.SaleStart.toISOString()).toBe('2027-02-19T09:00:00.000Z');
  });
});
