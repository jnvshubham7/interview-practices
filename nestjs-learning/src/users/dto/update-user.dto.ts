/**
 * UPDATE USER DTO
 * 
 * This DTO is used when updating user data.
 * All fields are optional for partial updates.
 */

import { IsEmail, IsString, MinLength, IsOptional, IsNumber } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  lastName?: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;

  @IsOptional()
  @IsNumber()
  age?: number;
}
