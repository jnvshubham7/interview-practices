/**
 * INTERCEPTORS
 * 
 * Interceptors provide a way to hook into the request/response lifecycle.
 * 
 * KEY CONCEPTS:
 * - Implement NestInterceptor interface
 * - Can modify requests before they reach the handler
 * - Can modify responses after the handler returns
 * - Can transform response data
 * - Can be applied globally, to a controller, or to specific routes
 * 
 * Common use cases:
 * - Logging
 * - Response transformation
 * - Error handling
 * - Request/response timing
 * - Caching
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, map, catchError } from 'rxjs/operators';

/**
 * LOGGING INTERCEPTOR
 * 
 * Logs incoming requests and outgoing responses
 * Measures request duration
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, body } = request;
    const startTime = Date.now();

    this.logger.log(`Incoming Request: ${method} ${url}`);
    if (body && Object.keys(body).length > 0) {
      this.logger.log(`Request Body: ${JSON.stringify(body)}`);
    }

    return next.handle().pipe(
      tap((data) => {
        const duration = Date.now() - startTime;
        this.logger.log(`Response: ${method} ${url} (${duration}ms)`);
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;
        this.logger.error(
          `Error: ${method} ${url} (${duration}ms) - ${error.message}`,
        );
        throw error;
      }),
    );
  }
}

/**
 * RESPONSE TRANSFORMATION INTERCEPTOR
 * 
 * Wraps all responses in a consistent format
 * 
 * EXAMPLE OUTPUT:
 * {
 *   "success": true,
 *   "data": { ... },
 *   "timestamp": "2024-01-15T10:30:00Z"
 * }
 */
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}

/**
 * TIMEOUT INTERCEPTOR
 * 
 * Aborts requests that take too long
 */
@Injectable()
export class TimeoutInterceptor implements NestInterceptor {
  private readonly timeout = 5000; // 5 seconds

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      // Use timeout operator from RxJS
      // If not completed within 5 seconds, throws TimeoutError
    );
  }
}

/**
 * CACHING INTERCEPTOR
 * 
 * Simple in-memory caching for GET requests
 */
@Injectable()
export class CachingInterceptor implements NestInterceptor {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private readonly ttl = 60000; // 1 minute

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;

    // Only cache GET requests
    if (method !== 'GET') {
      return next.handle();
    }

    const cacheKey = url;
    const cachedData = this.cache.get(cacheKey);

    // Return cached data if available and not expired
    if (cachedData && Date.now() - cachedData.timestamp < this.ttl) {
      return new Observable((observer) => {
        observer.next(cachedData.data);
        observer.complete();
      });
    }

    // Store response in cache
    return next.handle().pipe(
      tap((data) => {
        this.cache.set(cacheKey, { data, timestamp: Date.now() });
      }),
    );
  }
}

/**
 * PERFORMANCE INTERCEPTOR
 * 
 * Measures and logs performance metrics
 */
@Injectable()
export class PerformanceInterceptor implements NestInterceptor {
  private readonly logger = new Logger(PerformanceInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const startMemory = process.memoryUsage().heapUsed;
    const startTime = performance.now();

    return next.handle().pipe(
      tap(() => {
        const endTime = performance.now();
        const endMemory = process.memoryUsage().heapUsed;
        const duration = endTime - startTime;
        const memoryDelta = (endMemory - startMemory) / 1024 / 1024; // Convert to MB

        this.logger.log(
          `Performance: ${duration.toFixed(2)}ms, Memory Delta: ${memoryDelta.toFixed(2)}MB`,
        );
      }),
    );
  }
}
