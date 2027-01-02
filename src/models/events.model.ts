import { Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { STATUS } from '../generated/prisma/enums.js';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  nameEvent: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @Type(() => Date)
  @IsDate()
  date: Date;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsOptional()
  @IsString()
  poster?: string | null;

  @IsOptional()
  @IsEnum(STATUS)
  status?: STATUS;
}

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nameEvent?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  category?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  date?: Date;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsString()
  poster?: string | null;

  @IsOptional()
  @IsEnum(STATUS)
  status?: STATUS;
}

export class CreateTicketTypeDto {
  @IsIn(['Regular', 'VIP'])
  name: 'Regular' | 'VIP';

  @IsInt()
  @Min(0)
  price: number;

  @IsInt()
  @Min(0)
  quota: number;

  @Type(() => Date)
  @IsDate()
  SaleStart: Date;

  @Type(() => Date)
  @IsDate()
  SaleEnd: Date;
}

export class UpdateTicketTypeDto {
  @IsOptional()
  @IsIn(['Regular', 'VIP'])
  name?: 'Regular' | 'VIP';

  @IsOptional()
  @IsInt()
  @Min(0)
  price?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  quota?: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  SaleStart?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  SaleEnd?: Date;
}
