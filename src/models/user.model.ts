import {  IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
  @IsString() @IsOptional() name?: string;
  @IsString() @IsOptional() phone?: string;
}

export  class CreateUserDto {
  @IsString() @IsOptional() email?: string;
  @IsString() @IsOptional() password?: string;
}


