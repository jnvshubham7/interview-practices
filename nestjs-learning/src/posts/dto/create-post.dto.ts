/**
 * CREATE POST DTO
 */

import { IsString, MinLength, MaxLength, IsOptional, IsArray } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @MinLength(5)
  @MaxLength(100)
  title: string;

  @IsString()
  @MinLength(10)
  content: string;

  @IsOptional()
  @IsArray()
  tags?: string[];

  @IsOptional()
  @IsString()
  summary?: string;
}
