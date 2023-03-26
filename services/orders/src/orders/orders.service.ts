import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import type { CreateOrderInput, Product } from '@shop/types';

const API_URL = process.env.API_URL || 'http://localhost:4000';

@Injectable()
export class OrdersService {
  // in memory until there's a db
  private orders: any[] = [];

  findAll() {
    return this.orders;
  }

  findOne(id: number) {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException();
    return order;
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
    const totalCents = input.items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
    const order = { id: this.orders.length + 1, ...input, totalCents, createdAt: new Date() };
    this.orders.push(order);
    return order;
  }
}
