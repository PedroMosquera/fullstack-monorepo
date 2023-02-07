import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { CreateOrderInput } from '@shop/types';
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
}
