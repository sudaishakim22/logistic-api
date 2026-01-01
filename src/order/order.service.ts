import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order, OrderStatus } from './entity/order.entity';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  private generateTrackingNumber(): string {
    return 'TRX-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }

  async create(dto: CreateOrderDto): Promise<Order> {
    const order = this.orderRepo.create({
      ...dto,
      trackingNumber: this.generateTrackingNumber(),
      status: OrderStatus.PENDING,
    });

    return this.orderRepo.save(order);
  }

  async findAll(filters?: {
    status?: OrderStatus;
    sender?: string;
    recipient?: string;
  }): Promise<Order[]> {
    const query = this.orderRepo.createQueryBuilder('order');

    if (filters?.status) {
      query.andWhere('order.status = :status', {
        status: filters.status,
      });
    }

    if (filters?.sender) {
      query.andWhere('LOWER(order.senderName) LIKE LOWER(:sender)', {
        sender: `%${filters.sender}%`,
      });
    }

    if (filters?.recipient) {
      query.andWhere('LOWER(order.recipientName) LIKE LOWER(:recipient)', {
        recipient: `%${filters.recipient}%`,
      });
    }

    return query.orderBy('order.createdAt', 'DESC').getMany();
    // return this.orderRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findByTracking(trackingNumber: string) {
    const order = await this.orderRepo.findOne({ where: { trackingNumber } });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async updateStatus(trackingNumber: string, status: OrderStatus) {
    const order = await this.findByTracking(trackingNumber);
    order.status = status;
    return this.orderRepo.save(order);
  }

  async cancel(trackingNumber: string) {
    const order = await this.findByTracking(trackingNumber);

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException('Only pending orders can be canceled');
    }

    order.status = OrderStatus.CANCELED;
    return this.orderRepo.save(order);
  }
}
