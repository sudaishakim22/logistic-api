import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({
    example: 'John Doe',
    description: 'Name of the sender',
  })
  @IsNotEmpty()
  senderName: string;

  @ApiProperty({
    example: 'Jane Smith',
    description: 'Name of the recipient',
  })
  @IsNotEmpty()
  recipientName: string;

  @ApiProperty({
    example: 'Jakarta',
    description: 'Origin city',
  })
  @IsNotEmpty()
  origin: string;

  @ApiProperty({
    example: 'Surabaya',
    description: 'Destination city',
  })
  @IsNotEmpty()
  destination: string;
}
