import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { BadRequestException } from '@nestjs/common';
import type { OrderStatus } from '@shop/types';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Query('status') status?: OrderStatus) {
    if (status && !['PENDING', 'PAID', 'SHIPPED', 'CANCELLED'].includes(status)) {
      throw new BadRequestException(`unknown status ${status}`);
    }
    return this.ordersService.findAll(status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: CreateOrderDto) {
    return this.ordersService.create(body);
  }

  @Patch(':id/status')
  setStatus(@Param('id') id: string, @Body() body: { status: OrderStatus }) {
    return this.ordersService.setStatus(Number(id), body.status);
  }
}
