import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class JwtGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
export declare class RolesGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
export declare class RateLimitGuard implements CanActivate {
    private requestCounts;
    private readonly LIMIT;
    private readonly WINDOW_MS;
    canActivate(context: ExecutionContext): boolean;
}
