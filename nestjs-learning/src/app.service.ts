/**
 * APP SERVICE
 * 
 * Service for application-wide business logic
 */

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `
    🚀 Welcome to NestJS Learning Backend!
    
    This is a comprehensive backend demonstrating all NestJS concepts:
    
    📚 Key Areas:
    1. Controllers - Handle HTTP requests
    2. Services - Business logic and data access
    3. Modules - Organize related components
    4. DTOs - Data validation and transformation
    5. Guards - Authentication and authorization
    6. Interceptors - Request/response processing
    7. Middleware - Pre-route processing
    8. Decorators - Custom annotations
    9. Exception Filters - Error handling
    10. Pipes - Data transformation and validation
    
    🔗 Quick Links:
    - GET  /api-info - API information
    - GET  /health - Health check
    - GET  /users - User management
    - GET  /posts - Blog posts
    - GET  /concepts - Learn NestJS concepts
    
    📖 Start exploring at /users or /posts!
    `;
  }
}
