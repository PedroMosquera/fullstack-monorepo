import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import type { CreateOrderInput, OrderStatus } from '@shop/types';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: CreateOrderInput) {
    return this.ordersService.create(body);
  }

  @Patch(':id/status')
  setStatus(@Param('id') id: string, @Body() body: { status: OrderStatus }) {
    return this.ordersService.setStatus(Number(id), body.status);
  }
}
