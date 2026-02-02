/**
 * CREATE USER DTO (Data Transfer Object)
 * 
 * DTOs are classes used to:
 * 1. Define the shape of data coming from client
 * 2. Validate incoming data
 * 3. Auto-transform data to proper types
 * 
 * This DTO is used when creating a new user.
 * The @IsEmail, @IsString decorators come from class-validator package
 */

import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  /**
   * Email of the user
   * @IsEmail - Validates that the value is a valid email
   */
  @IsEmail()
  email: string;

  /**
   * User's first name
   * @IsString - Validates that the value is a string
   * @MinLength(2) - Ensures minimum length of 2 characters
   */
  @IsString()
  @MinLength(2)
  firstName: string;

  /**
   * User's last name
   */
  @IsString()
  @MinLength(2)
  lastName: string;

  /**
   * User's password (hashed in real application)
   */
  @IsString()
  @MinLength(6)
  password: string;

  /**
   * User's age - Optional field
   * @IsOptional - This field is not required
   */
  @IsOptional()
  age?: number;
}
