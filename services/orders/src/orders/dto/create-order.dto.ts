import { Type } from 'class-transformer';
import { ArrayMinSize, IsEmail, IsInt, IsPositive, ValidateNested } from 'class-validator';

class OrderItemDto {
  @IsInt()
  productId: number;

  @IsInt()
  @IsPositive()
  quantity: number;

  @IsInt()
  @IsPositive()
  priceCents: number;
}

export class CreateOrderDto {
  @IsEmail()
  email: string;

  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
