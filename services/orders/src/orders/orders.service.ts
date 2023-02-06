import { Injectable, NotFoundException } from '@nestjs/common';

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

  create(body: any) {
    const order = { id: this.orders.length + 1, ...body, createdAt: new Date() };
    this.orders.push(order);
    return order;
  }
}
