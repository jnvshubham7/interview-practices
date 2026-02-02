/**
 * CUSTOM DECORATORS
 * 
 * Decorators are a TypeScript feature that allow you to annotate and modify
 * classes, properties, methods, and parameters.
 * 
 * Custom decorators help reduce code duplication and improve readability.
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * @CurrentUser() Decorator
 * 
 * Extracts the current user from the request object
 * (Assumes user info is attached by a guard)
 * 
 * USAGE:
 * @Get()
 * getSomething(@CurrentUser() user: any) {
 *   console.log(user.id);
 * }
 */
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

/**
 * @Ip() Decorator
 * 
 * Extracts the client's IP address
 * 
 * USAGE:
 * @Get()
 * getSomething(@Ip() ip: string) {
 *   console.log('Request from IP:', ip);
 * }
 */
export const Ip = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  return request.ip;
});

/**
 * @Paginate() Decorator
 * 
 * Extracts and validates pagination parameters
 * Provides default values if not specified
 * 
 * USAGE:
 * @Get()
 * getUsers(@Paginate() pagination: { page: number; limit: number }) {
 *   // Use pagination.page and pagination.limit
 * }
 */
export const Paginate = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const page = Math.max(1, parseInt(request.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(request.query.limit) || 10));

    return {
      page,
      limit,
      skip: (page - 1) * limit,
    };
  },
);

/**
 * @Public() Decorator
 * 
 * Marks routes that don't require authentication
 * Works with JwtGuard when combined with SetMetadata
 * 
 * USAGE:
 * @Public()
 * @Get('public-data')
 * getPublicData() {
 *   // This route doesn't require JWT
 * }
 */
import { SetMetadata } from '@nestjs/common';

export const Public = () => SetMetadata('isPublic', true);

/**
 * @Throttle() Decorator
 * 
 * Example decorator for rate limiting metadata
 * 
 * USAGE:
 * @Throttle(10, 60) // 10 requests per 60 seconds
 * @Post()
 * createUser(@Body() dto: CreateUserDto) {
 *   // Route limited to 10 requests per minute
 * }
 */
export const Throttle = (limit: number, windowMs: number) =>
  SetMetadata('throttle', { limit, windowMs });
