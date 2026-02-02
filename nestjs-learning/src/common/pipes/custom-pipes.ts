/**
 * CUSTOM PIPES
 * 
 * Pipes transform and validate data.
 * 
 * KEY CONCEPTS:
 * - Pipes implement the PipeTransform interface
 * - transform() method processes the value
 * - Can validate or transform data
 * - Examples: ParseIntPipe, ParseFloatPipe, ValidationPipe
 * - Can be applied globally, to a controller, or to specific parameters
 */

import {
  Injectable,
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * Parse String to Int
 * Converts string parameters to integers
 */
@Injectable()
export class ParseIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    const int = parseInt(value, 10);

    if (isNaN(int)) {
      throw new BadRequestException(
        `${metadata.data} must be a valid integer`,
      );
    }

    return int;
  }
}

/**
 * Custom Validation Pipe
 * Ensures a string is not empty and meets minimum length
 */
@Injectable()
export class StringValidationPipe implements PipeTransform<string, string> {
  constructor(private readonly minLength: number = 1) {}

  transform(value: string, metadata: ArgumentMetadata): string {
    if (!value || value.trim().length === 0) {
      throw new BadRequestException(
        `${metadata.data} cannot be empty`,
      );
    }

    if (value.length < this.minLength) {
      throw new BadRequestException(
        `${metadata.data} must be at least ${this.minLength} characters`,
      );
    }

    return value.trim();
  }
}

/**
 * Email Validation Pipe
 * Validates if a string is a valid email
 */
@Injectable()
export class EmailValidationPipe implements PipeTransform<string, string> {
  private readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  transform(value: string, metadata: ArgumentMetadata): string {
    if (!this.emailRegex.test(value)) {
      throw new BadRequestException(
        `${metadata.data} must be a valid email address`,
      );
    }

    return value.toLowerCase();
  }
}

/**
 * UUID Validation Pipe
 * Validates if a string is a valid UUID
 */
@Injectable()
export class UuidValidationPipe implements PipeTransform<string, string> {
  private readonly uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  transform(value: string, metadata: ArgumentMetadata): string {
    if (!this.uuidRegex.test(value)) {
      throw new BadRequestException(
        `${metadata.data} must be a valid UUID`,
      );
    }

    return value;
  }
}
