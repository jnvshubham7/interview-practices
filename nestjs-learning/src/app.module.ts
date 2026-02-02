/**
 * APP MODULE - Root Module
 * 
 * The root module is the entry point of the application.
 * It imports and organizes all other feature modules.
 * 
 * Structure:
 * - AppModule (root)
 *   - UsersModule
 *   - PostsModule
 *   - ConceptsModule
 */

import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { ConceptsModule } from './concepts/concepts.module';
import { RequestLoggingMiddleware } from './common/middleware/custom.middleware';

@Module({
  // Import other feature modules
  imports: [UsersModule, PostsModule, ConceptsModule],

  // Root controllers
  controllers: [AppController],

  // Root providers
  providers: [AppService],
})
export class AppModule implements NestModule {
  /**
   * Configure middleware
   * Middleware executes in the order it's added
   */
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggingMiddleware).forRoutes('*'); // Apply to all routes
  }
}
