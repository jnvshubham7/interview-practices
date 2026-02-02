/**
 * HTTP EXCEPTION FILTER
 * 
 * Exception Filters catch exceptions and format error responses.
 * 
 * KEY CONCEPTS:
 * - Catch exceptions from anywhere in the application
 * - Format error responses consistently
 * - Can be applied globally, to a controller, or to a specific route
 * - Useful for logging errors
 */

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { Response } from 'express';

/**
 * Catches all HTTP exceptions and formats the response
 */
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // Handle class-validator validation errors
    if (status === HttpStatus.BAD_REQUEST && typeof exceptionResponse === 'object') {
      const validationResponse = exceptionResponse as any;
      response.status(status).json({
        statusCode: status,
        message: validationResponse.message || 'Bad Request',
        error: 'Validation Error',
        errors: validationResponse.message, // class-validator error details
      });
      return;
    }

    response.status(status).json({
      statusCode: status,
      message: exceptionResponse instanceof Object
        ? (exceptionResponse as any).message
        : exceptionResponse,
      timestamp: new Date().toISOString(),
    });
  }
}

/**
 * Global exception filter for any unexpected errors
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = exception.message;
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    console.error('Unhandled Exception:', exception); // Log for debugging

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
