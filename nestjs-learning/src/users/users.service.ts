/**
 * USERS SERVICE
 * 
 * Services contain business logic.
 * They are marked with @Injectable() decorator, making them available for Dependency Injection.
 * 
 * KEY CONCEPTS:
 * - @Injectable(): Marks a class as a service provider (can be injected into other classes)
 * - Dependency Injection: Services are injected via constructor
 * - Single Responsibility: Each service handles one business domain
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UsersService {
  /**
   * In-memory database for learning purposes
   * In production, you'd use TypeORM, Prisma, or other ORMs
   */
  private users: User[] = [
    {
      id: '1',
      email: 'john@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: 'hashed_password_123',
      age: 28,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  /**
   * Create a new user
   * 
   * @param createUserDto - The data transfer object containing user details
   * @returns The newly created user
   * @throws BadRequestException if email already exists
   */
  create(createUserDto: CreateUserDto): User {
    // Check if user with this email already exists
    const existingUser = this.users.find(
      (user) => user.email === createUserDto.email,
    );

    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    // Create new user object
    const newUser: User = {
      id: uuidv4(), // Generate unique ID
      ...createUserDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add to in-memory database
    this.users.push(newUser);

    return newUser;
  }

  /**
   * Get all users
   * 
   * @returns Array of all users
   */
  findAll(): User[] {
    return this.users;
  }

  /**
   * Find a user by ID
   * 
   * @param id - The user's unique identifier
   * @returns The user object
   * @throws NotFoundException if user doesn't exist
   */
  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  /**
   * Find a user by email
   * 
   * @param email - The user's email
   * @returns The user object or null
   */
  findByEmail(email: string): User | null {
    return this.users.find((u) => u.email === email) || null;
  }

  /**
   * Update a user
   * 
   * @param id - The user's ID
   * @param updateUserDto - The data to update
   * @returns The updated user
   * @throws NotFoundException if user doesn't exist
   * @throws BadRequestException if new email already exists
   */
  update(id: string, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id); // Will throw NotFoundException if not found

    // Check if new email is already in use by another user
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const emailExists = this.users.some(
        (u) => u.email === updateUserDto.email && u.id !== id,
      );

      if (emailExists) {
        throw new BadRequestException('This email is already in use');
      }
    }

    // Update user properties
    Object.assign(user, updateUserDto);
    user.updatedAt = new Date();

    return user;
  }

  /**
   * Delete a user
   * 
   * @param id - The user's ID
   * @returns The deleted user
   * @throws NotFoundException if user doesn't exist
   */
  remove(id: string): User {
    const user = this.findOne(id); // Will throw NotFoundException if not found

    // Remove user from array
    this.users = this.users.filter((u) => u.id !== id);

    return user;
  }

  /**
   * Get users by age range
   * Example of a custom business logic method
   * 
   * @param minAge - Minimum age
   * @param maxAge - Maximum age
   * @returns Array of users within the age range
   */
  findByAgeRange(minAge: number, maxAge: number): User[] {
    return this.users.filter(
      (user) => user.age && user.age >= minAge && user.age <= maxAge,
    );
  }

  /**
   * Search users by name
   * Example of search functionality
   * 
   * @param searchTerm - The name to search for
   * @returns Array of matching users
   */
  searchByName(searchTerm: string): User[] {
    const term = searchTerm.toLowerCase();
    return this.users.filter(
      (user) =>
        user.firstName.toLowerCase().includes(term) ||
        user.lastName.toLowerCase().includes(term),
    );
  }
}
