import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
export declare class LoggingInterceptor implements NestInterceptor {
    private readonly logger;
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
export declare class TransformInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
export declare class TimeoutInterceptor implements NestInterceptor {
    private readonly timeout;
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
export declare class CachingInterceptor implements NestInterceptor {
    private cache;
    private readonly ttl;
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
export declare class PerformanceInterceptor implements NestInterceptor {
    private readonly logger;
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
