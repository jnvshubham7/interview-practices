/**
 * USERS MODULE
 * 
 * Modules are containers for organizing related components.
 * 
 * KEY CONCEPTS:
 * - @Module(): Decorator to define a module
 * - imports: Array of other modules to import
 * - controllers: Array of controllers in this module
 * - providers: Array of services and other providers
 * - exports: Services that other modules can use
 * 
 * Benefits of modules:
 * - Organize code by feature
 * - Encapsulation and clear dependencies
 * - Reusability of modules in different projects
 */

import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  // Controllers that belong to this module
  controllers: [UsersController],

  // Providers (services, etc.) that belong to this module
  providers: [UsersService],

  // Export services so other modules can use them
  // For example, if we had an AuthModule, it could inject UsersService
  exports: [UsersService],
})
export class UsersModule {}
