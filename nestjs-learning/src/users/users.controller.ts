/**
 * USERS CONTROLLER
 * 
 * Controllers handle incoming HTTP requests and return responses.
 * They define routes and delegate business logic to services.
 * 
 * KEY CONCEPTS:
 * - @Controller(): Defines the controller and its route prefix
 * - Decorators (@Get, @Post, @Put, @Delete): Define HTTP methods
 * - @Param, @Body, @Query: Extract data from requests
 * - Dependency Injection: Services injected via constructor
 * - HTTP Status Codes: Returned by NestJS automatically (201 for POST, 200 for GET, etc.)
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

/**
 * @Controller('users') - All routes start with /users
 * Examples:
 * - GET /users
 * - POST /users
 * - GET /users/:id
 * - PUT /users/:id
 * - DELETE /users/:id
 */
@Controller('users')
export class UsersController {
  /**
   * Dependency Injection:
   * NestJS automatically injects the UsersService instance
   * The service is only instantiated once (Singleton pattern)
   */
  constructor(private readonly usersService: UsersService) {}

  /**
   * POST /users
   * Create a new user
   * 
   * @Body() - Extracts the request body and validates it against CreateUserDto
   * The validation is done automatically by the ValidationPipe in main.ts
   * 
   * @returns The newly created user with 201 status code
   * 
   * EXAMPLE REQUEST:
   * POST /users
   * {
   *   "email": "jane@example.com",
   *   "firstName": "Jane",
   *   "lastName": "Smith",
   *   "password": "securepass123",
   *   "age": 25
   * }
   */
  @Post()
  @HttpCode(HttpStatus.CREATED) // Returns 201 instead of default 200
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  /**
   * GET /users
   * Get all users with optional filtering
   * 
   * @Query() - Extracts query parameters
   * Example: GET /users?minAge=20&maxAge=30
   * 
   * @returns Array of all users or filtered users
   */
  @Get()
  findAll(
    @Query('minAge') minAge?: string,
    @Query('maxAge') maxAge?: string,
    @Query('search') search?: string,
  ) {
    // If age range is provided, filter by age
    if (minAge && maxAge) {
      return this.usersService.findByAgeRange(
        parseInt(minAge, 10),
        parseInt(maxAge, 10),
      );
    }

    // If search term is provided, search by name
    if (search) {
      return this.usersService.searchByName(search);
    }

    // Return all users
    return this.usersService.findAll();
  }

  /**
   * GET /users/:id
   * Get a specific user by ID
   * 
   * @Param('id') - Extracts the 'id' from the URL path
   * Example: GET /users/123
   * 
   * @returns The user object
   * @throws NotFoundException if user doesn't exist
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  /**
   * PUT /users/:id
   * Update a user
   * 
   * @Param('id') - The user ID from URL
   * @Body() - The updated data (validated against UpdateUserDto)
   * 
   * @returns The updated user
   * @throws NotFoundException if user doesn't exist
   * @throws BadRequestException if email already exists
   * 
   * EXAMPLE REQUEST:
   * PUT /users/123
   * {
   *   "firstName": "Janet",
   *   "age": 26
   * }
   */
  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  /**
   * DELETE /users/:id
   * Delete a user
   * 
   * @Param('id') - The user ID
   * 
   * @returns The deleted user
   * @throws NotFoundException if user doesn't exist
   */
  @Delete(':id')
  @HttpCode(HttpStatus.OK) // Returns 200 for successful deletion
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  /**
   * GET /users/:id/profile
   * Example of a nested route with additional business logic
   * 
   * @Param('id') - The user ID
   * 
   * @returns User profile with formatted data
   */
  @Get(':id/profile')
  getProfile(@Param('id') id: string) {
    const user = this.usersService.findOne(id);
    // Format data for profile view
    return {
      id: user.id,
      email: user.email,
      fullName: `${user.firstName} ${user.lastName}`,
      age: user.age,
      memberSince: user.createdAt,
    };
  }
}
