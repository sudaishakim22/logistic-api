import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  ApiBadRequestResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
} from '@nestjs/swagger';
import { Order, OrderStatus } from './entity/order.entity';
import { UpdateStatusDto } from './dto/update-status.dto';
import { BadRequestResponse } from './swagger/bad-request.response';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new shipment order',
    description:
      'Create a shipment order with sender, recipient, origin, and destination. Status will default to Pending.',
  })
  @ApiResponse({
    status: 201,
    description: 'Order successfully created',
    type: Order,
  })
  @ApiBadRequestResponse({
    description: 'Validation error – required fields are missing',
    type: BadRequestResponse,
  })
  create(@Body() dto: CreateOrderDto) {
    return this.orderService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all orders',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: OrderStatus,
    description: 'Filter by order status',
  })
  @ApiQuery({
    name: 'sender',
    required: false,
    example: 'John',
    description: 'Filter by sender name (partial match)',
  })
  @ApiQuery({
    name: 'recipient',
    required: false,
    example: 'Jane',
    description: 'Filter by recipient name (partial match)',
  })
  @ApiResponse({
    status: 200,
    description: 'Filtered list of orders',
    type: [Order],
  })
  findAll(
    @Query('status') status?: OrderStatus,
    @Query('sender') sender?: string,
    @Query('recipient') recipient?: string,
  ) {
    return this.orderService.findAll({ status, sender, recipient });
  }

  @Get(':trackingNumber')
  @ApiOperation({
    summary: 'Track order by tracking number',
  })
  @ApiParam({
    name: 'trackingNumber',
    example: 'TRX-1700000000-123',
  })
  @ApiResponse({
    status: 200,
    description: 'Order found',
    type: Order,
  })
  @ApiResponse({
    status: 404,
    description: 'Order not found',
    schema: {
      example: {
        message: 'Order not found',
        error: 'Not Found',
        statusCode: 404,
      },
    },
  })
  track(@Param('trackingNumber') trackingNumber: string) {
    return this.orderService.findByTracking(trackingNumber);
  }

  @Patch(':trackingNumber/status')
  @ApiOperation({
    summary: 'Update order status',
  })
  @ApiResponse({
    status: 200,
    description: 'Order status updated',
    type: Order,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid status value',
    schema: {
      example: {
        message: [
          'status must be one of the following values: Pending, In Transit, Delivered, Canceled',
        ],
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  updateStatus(
    @Param('trackingNumber') trackingNumber: string,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.orderService.updateStatus(trackingNumber, dto.status);
  }

  @Patch(':trackingNumber/cancel')
  @ApiOperation({
    summary: 'Cancel order',
    description: 'Only orders with Pending status can be canceled',
  })
  @ApiResponse({
    status: 200,
    description: 'Order canceled',
    type: Order,
  })
  @ApiResponse({
    status: 400,
    description: 'Only pending orders can be canceled',
    schema: {
      example: {
        message: 'Only pending orders can be canceled',
        error: 'Bad Request',
        statusCode: 400,
      },
    },
  })
  cancel(@Param('trackingNumber') trackingNumber: string) {
    return this.orderService.cancel(trackingNumber);
  }
}
