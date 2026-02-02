/**
 * AUTH GUARD
 * 
 * Guards control whether requests reach handlers.
 * Implements CanActivate interface with canActivate() method.
 * 
 * KEY CONCEPTS:
 * - Guards run before route handlers
 * - Return true to allow, false to reject
 * - Can throw exceptions to reject with custom status codes
 * - Commonly used for authentication/authorization
 * 
 * Execution order: Middleware -> Guards -> Pipes -> Interceptors -> Route Handler
 */

import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class JwtGuard implements CanActivate {
  /**
   * Determine if the current request is allowed
   * 
   * @param context - Provides access to request, response, etc.
   * @returns true if allowed, false otherwise
   */
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    // In a real app, you'd validate a JWT token here
    // Example: Check if Authorization header exists and is valid
    const token = request.headers.authorization;

    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    // Simple token validation for learning (not secure!)
    if (!token.startsWith('Bearer ')) {
      throw new UnauthorizedException('Invalid token format');
    }

    // Attach user info to request for later use
    request.user = { id: '1', email: 'user@example.com' };

    return true;
  }
}

/**
 * ROLE GUARD
 * 
 * More advanced guard that checks user roles
 * Can be used in combination with other guards
 */
@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // Check if user is admin
    if (user && user.role === 'admin') {
      return true;
    }

    throw new UnauthorizedException(
      'Only admins can access this resource',
    );
  }
}

/**
 * RATE LIMIT GUARD
 * 
 * Example of a guard for rate limiting
 */
@Injectable()
export class RateLimitGuard implements CanActivate {
  private requestCounts = new Map<string, number[]>();
  private readonly LIMIT = 10; // 10 requests
  private readonly WINDOW_MS = 60000; // per 1 minute

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const clientIp = request.ip;
    const now = Date.now();

    if (!this.requestCounts.has(clientIp)) {
      this.requestCounts.set(clientIp, []);
    }

    const timestamps = this.requestCounts.get(clientIp) || [];

    // Remove timestamps outside the window
    const validTimestamps = timestamps.filter(
      (timestamp) => now - timestamp < this.WINDOW_MS,
    );

    if (validTimestamps.length >= this.LIMIT) {
      throw new UnauthorizedException('Rate limit exceeded');
    }

    validTimestamps.push(now);
    this.requestCounts.set(clientIp, validTimestamps);

    return true;
  }
}
