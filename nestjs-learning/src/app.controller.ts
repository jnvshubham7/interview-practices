/**
 * APP CONTROLLER
 * 
 * The root controller handles the main application endpoints.
 */

import { Controller, Get, Redirect } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * GET /
   * Welcome endpoint
   */
  @Get()
  getHello() {
    return this.appService.getHello();
  }

  /**
   * GET /health
   * Health check endpoint
   */
  @Get('health')
  health() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }

  /**
   * GET /docs
   * Redirect to API documentation
   */
  @Get('docs')
  @Redirect('/swagger')
  redirectToDocs() {}

  /**
   * GET /api-info
   * Information about the API
   */
  @Get('api-info')
  apiInfo() {
    return {
      name: 'NestJS Learning Backend',
      version: '1.0.0',
      description: 'Complete NestJS backend with all concepts and examples',
      endpoints: {
        users: '/users',
        posts: '/posts',
        concepts: '/concepts',
        health: '/health',
      },
      features: [
        'Controllers & Services',
        'DTOs & Validation',
        'Guards & Authorization',
        'Interceptors & Middleware',
        'Exception Filters',
        'Custom Decorators',
        'Dependency Injection',
        'Module Organization',
      ],
    };
  }
}
