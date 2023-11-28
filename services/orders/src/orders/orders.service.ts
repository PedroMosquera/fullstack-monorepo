import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { CreateOrderInput, OrderStatus, Product } from '@shop/types';
import { PrismaService } from '../prisma.service';
import { QueueService } from '../queue/queue.service';

const API_URL = process.env.API_URL || 'http://localhost:4000';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queue: QueueService,
  ) {}

  findAll(status?: OrderStatus) {
    return this.prisma.order.findMany({
      where: status ? { status } : undefined,
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const order = await this.prisma.order.findUnique({ where: { id }, include: { items: true } });
    if (!order) throw new NotFoundException();
    return order;
  }

  static readonly transitions: Record<OrderStatus, OrderStatus[]> = {
    PENDING: ['PAID', 'CANCELLED'],
    PAID: ['SHIPPED', 'CANCELLED'],
    SHIPPED: [],
    CANCELLED: [],
  };

  async setStatus(id: number, status: OrderStatus) {
    const order = await this.findOne(id);
    if (!OrdersService.transitions[order.status].includes(status)) {
      throw new BadRequestException(`cannot go from ${order.status} to ${status}`);
    }
    return this.prisma.order.update({ where: { id }, data: { status } });
  }

  async create(input: CreateOrderInput) {
    for (const item of input.items) {
      const res = await fetch(`${API_URL}/products/${item.productId}`);
      if (!res.ok) throw new BadRequestException(`unknown product ${item.productId}`);
      const product = (await res.json()) as Product;
      if (product.stock < item.quantity) {
        throw new BadRequestException(`not enough stock for ${product.name}`);
      }
    }
    // FIXME: if the second reserve fails the first one is never released
    for (const item of input.items) {
      const res = await fetch(`${API_URL}/products/${item.productId}/reserve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: item.quantity }),
      });
      if (!res.ok) throw new BadRequestException('could not reserve stock');
    }
    const totalCents = input.items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
    const order = await this.prisma.order.create({
      data: { email: input.email, totalCents, items: { create: input.items } },
      include: { items: true },
    });
    await this.queue.orderPlaced(order.id, order.email);
    return order;
  }
}
