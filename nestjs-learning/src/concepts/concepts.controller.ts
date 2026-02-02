/**
 * CONCEPTS CONTROLLER
 * 
 * Demonstrates various NestJS concepts and patterns
 */

import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  UseInterceptors,
  UseFilters,
  Query,
  Param,
} from '@nestjs/common';
import { JwtGuard, RolesGuard } from '../common/guards/auth.guard';
import {
  LoggingInterceptor,
  TransformInterceptor,
} from '../common/interceptors/custom.interceptors';
import { HttpExceptionFilter } from '../common/filters/http-exception.filter';
import { CurrentUser, Public, Ip, Paginate } from '../common/decorators/custom.decorators';

@Controller('concepts')
@UseInterceptors(LoggingInterceptor) // Apply to all routes in controller
@UseFilters(HttpExceptionFilter) // Apply to all routes in controller
export class ConceptsController {
  /**
   * DECORATORS EXAMPLE
   * 
   * Shows how to use custom decorators
   * GET /concepts/decorators
   */
  @Get('decorators')
  @Public()
  showDecorators(
    @CurrentUser() user: any,
    @Ip() clientIp: string,
    @Paginate() pagination: { page: number; limit: number; skip: number },
  ) {
    return {
      message: 'Custom decorators demo',
      currentUser: user,
      clientIp,
      pagination,
    };
  }

  /**
   * GUARDS EXAMPLE
   * 
   * Shows how to apply guards to protect routes
   * GET /concepts/protected
   */
  @Get('protected')
  @UseGuards(JwtGuard) // Require JWT authentication
  protectedRoute() {
    return {
      message: 'This route is protected by JWT guard',
      data: 'Secret information',
    };
  }

  /**
   * MULTIPLE GUARDS EXAMPLE
   * 
   * GET /concepts/admin-only
   */
  @Get('admin-only')
  @UseGuards(JwtGuard, RolesGuard) // Multiple guards applied in sequence
  adminOnlyRoute() {
    return {
      message: 'Only admins can access this',
    };
  }

  /**
   * DEPENDENCY INJECTION EXAMPLE
   * 
   * Services are automatically injected by NestJS
   * The framework handles instantiation and lifecycle
   */
  @Get('di-example')
  diExample() {
    return {
      message: 'Dependency Injection Example',
      explanation: `
        NestJS uses the Inversion of Control (IoC) container to manage dependencies.
        
        1. Services are marked with @Injectable()
        2. They're registered in the module's providers array
        3. Controllers inject them via constructor
        4. NestJS automatically creates instances and manages lifecycle
        
        Benefits:
        - Loose coupling between components
        - Easy to test (mock services)
        - Automatic lifecycle management
        - Singleton pattern by default
      `,
    };
  }

  /**
   * MIDDLEWARE EXAMPLE
   * 
   * Middleware executes before route handlers
   * See common/middleware for implementations
   */
  @Get('middleware-info')
  middlewareInfo() {
    return {
      message: 'Middleware Example',
      explanation: `
        Execution Order:
        1. Global Middleware
        2. Module Middleware
        3. Guards
        4. Interceptors (request phase)
        5. Pipes
        6. Route Handler
        7. Interceptors (response phase)
        8. Exception Filters
        
        Middleware is applied in app.module.ts using configure() method
      `,
    };
  }

  /**
   * PIPES EXAMPLE
   * 
   * Pipes validate and transform data
   */
  @Get('pipes/:id')
  pipesExample(@Param('id') id: string) {
    return {
      message: 'Pipes validate and transform data',
      receivedId: id,
      idType: typeof id,
      explanation: `
        Pipes are used to:
        1. Validate incoming data
        2. Transform data to the correct type
        3. Apply class-validator decorators in DTOs
        4. Create custom validation rules
        
        Built-in pipes:
        - ValidationPipe: Validates DTOs
        - ParseIntPipe: Converts string to int
        - ParseFloatPipe: Converts string to float
        - ParseBoolPipe: Converts string to boolean
        - ParseUUIDPipe: Validates UUID format
      `,
    };
  }

  /**
   * INTERCEPTORS EXAMPLE
   * 
   * Interceptors hook into request/response lifecycle
   */
  @Get('interceptors')
  @UseInterceptors(TransformInterceptor)
  interceptorsExample() {
    return {
      message: 'Interceptors hook into request/response lifecycle',
      explanation: `
        Interceptors can:
        1. Log requests and responses
        2. Transform response data
        3. Implement caching
        4. Handle errors
        5. Measure performance
        
        Applied with @UseInterceptors() decorator
      `,
    };
  }

  /**
   * EXCEPTION HANDLING EXAMPLE
   * 
   * Shows different exception types
   */
  @Get('exceptions/:code')
  exceptionExample(@Param('code') code: string) {
    // Throw different exceptions based on code
    if (code === '404') {
      throw new Error('Not Found');
    }

    return {
      message: 'Exception handling example',
      code,
    };
  }

  /**
   * QUERY PARAMETERS EXAMPLE
   * 
   * Shows how to extract and validate query parameters
   * GET /concepts/query?name=john&age=30&active=true
   */
  @Get('query')
  queryExample(
    @Query('name') name?: string,
    @Query('age') age?: string,
    @Query('active') active?: string,
  ) {
    return {
      message: 'Query parameters example',
      params: {
        name: name || 'Not provided',
        age: age ? parseInt(age) : 'Not provided',
        active: active === 'true',
      },
      tips: `
        Query parameters are accessed with @Query() decorator.
        They're always strings and need manual type conversion.
        Use ValidationPipe with DTOs for automatic validation.
      `,
    };
  }

  /**
   * COMPLETE REQUEST LIFECYCLE DEMO
   * 
   * This route demonstrates the complete flow with all concepts
   */
  @Post('lifecycle')
  @UseGuards(JwtGuard)
  @UseInterceptors(LoggingInterceptor)
  lifecycleDemo(@Body() body: any, @CurrentUser() user: any) {
    return {
      message: 'Complete request lifecycle demo',
      flow: [
        '1. Request enters through middleware (logging, auth)',
        '2. Guards verify permissions (JWT validation)',
        '3. Pipes validate/transform data (DTO validation)',
        '4. Handler processes the request (this function)',
        '5. Interceptors can transform response',
        '6. Response sent to client',
        '7. Exceptions caught by filters if errors occur',
      ],
      receivedData: body,
      user,
    };
  }
}
