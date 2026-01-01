import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { OrderStatus } from '../entity/order.entity';

export class UpdateStatusDto {
  @ApiProperty({
    enum: OrderStatus,
    example: OrderStatus.IN_TRANSIT,
    description: 'New status of the order',
  })
  @IsEnum(OrderStatus)
  status: OrderStatus;
}
