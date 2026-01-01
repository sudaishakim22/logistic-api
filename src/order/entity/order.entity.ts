import { ApiProperty } from '@nestjs/swagger';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum OrderStatus {
  PENDING = 'Pending',
  IN_TRANSIT = 'In Transit',
  DELIVERED = 'Delivered',
  CANCELED = 'Canceled',
}

@Entity()
export class Order {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'TRX-1700000000-123' })
  @Column({ unique: true })
  trackingNumber: string;

  @ApiProperty({ example: 'John Doe' })
  @Column()
  senderName: string;

  @ApiProperty({ example: 'Jane Smith' })
  @Column()
  recipientName: string;

  @ApiProperty({ example: 'Jakarta' })
  @Column()
  origin: string;

  @ApiProperty({ example: 'Surabaya' })
  @Column()
  destination: string;

  @ApiProperty({
    enum: OrderStatus,
    example: OrderStatus.PENDING,
  })
  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @ApiProperty({ example: '2025-01-01T10:00:00Z' })
  @CreateDateColumn()
  createdAt: Date;
}
