/**
 * CUSTOM MIDDLEWARE
 * 
 * Middleware functions execute sequentially before route handlers.
 * 
 * KEY CONCEPTS:
 * - Middleware has access to request, response, and next function
 * - Can modify request/response
 * - Must call next() to pass to next middleware
 * - Executes before guards and interceptors
 * - Applied at module or application level
 */

import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

/**
 * REQUEST LOGGING MIDDLEWARE
 * 
 * Logs all incoming requests
 */
@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(RequestLoggingMiddleware.name);

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, body } = req;
    const startTime = Date.now();

    this.logger.log(`→ ${method} ${originalUrl}`);

    // Log response after it's sent
    res.on('finish', () => {
      const duration = Date.now() - startTime;
      const { statusCode } = res;
      this.logger.log(
        `← ${method} ${originalUrl} ${statusCode} (${duration}ms)`,
      );
    });

    // Move to next middleware
    next();
  }
}

/**
 * AUTH MIDDLEWARE
 * 
 * Validates authentication token
 */
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly logger = new Logger(AuthMiddleware.name);

  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(' ')[1];

    if (token) {
      // In real app, validate JWT token here
      const user = { id: '1', email: 'user@example.com' }; // Mock user
      (req as any).user = user;
      this.logger.log('User authenticated: ' + user.email);
    }

    next();
  }
}

/**
 * CORS HEADERS MIDDLEWARE
 * 
 * Adds CORS headers to responses
 */
@Injectable()
export class CorsMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight requests
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  }
}

/**
 * REQUEST PARSING MIDDLEWARE
 * 
 * Validates and transforms request body
 */
@Injectable()
export class RequestParsingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Only process JSON requests
    if (req.is('application/json') && Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'Empty body' });
    }

    // Add timestamp to request
    (req as any).timestamp = new Date();

    next();
  }
}

/**
 * COMPRESSION MIDDLEWARE
 * 
 * Compresses response for better performance
 * In real app, you'd use compression package
 */
@Injectable()
export class CompressionMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Check if client accepts gzip compression
    const acceptEncoding = req.headers['accept-encoding'];

    if (acceptEncoding?.includes('gzip')) {
      res.setHeader('Content-Encoding', 'gzip');
      // In real implementation, compress the response
    }

    next();
  }
}
