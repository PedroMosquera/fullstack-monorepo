import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma.service';
import { OrdersService } from './orders.service';
import { QueueService } from '../queue/queue.service';

describe('OrdersService', () => {
  let service: OrdersService;
  const prisma = {
    order: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
          OrdersService,
          { provide: PrismaService, useValue: prisma },
          { provide: QueueService, useValue: { orderPlaced: jest.fn() } },
        ],
    }).compile();
    service = moduleRef.get(OrdersService);
    global.fetch = jest.fn();
    jest.clearAllMocks();
  });

  it('computes the total from the items', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, name: 'Blue mug', stock: 10 }),
    });
    prisma.order.create.mockImplementation(({ data }) => ({ id: 1, ...data }));

    const order = await service.create({
      email: 'a@example.com',
      items: [{ productId: 1, quantity: 3, priceCents: 1200 }],
    });

    expect(order.totalCents).toBe(3600);
  });

  it('refuses when stock is too low', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ id: 1, name: 'Blue mug', stock: 1 }),
    });

    await expect(
      service.create({ email: 'a@example.com', items: [{ productId: 1, quantity: 2, priceCents: 1200 }] }),
    ).rejects.toThrow(BadRequestException);
  });

  it('does not allow shipping a cancelled order', async () => {
    prisma.order.findUnique.mockResolvedValue({ id: 1, status: 'CANCELLED' });
    await expect(service.setStatus(1, 'SHIPPED')).rejects.toThrow(BadRequestException);
    expect(prisma.order.update).not.toHaveBeenCalled();
  });
});
