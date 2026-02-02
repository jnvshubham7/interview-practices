/**
 * USER ENTITY
 * 
 * Entities represent the shape of data in the database.
 * In a real application, this would use TypeORM decorators @Entity, @Column
 * 
 * For this learning project, we use a simple class to represent the structure.
 */

export class User {
  /**
   * Unique identifier for the user
   * Typically auto-generated (UUID or sequential ID)
   */
  id: string;

  /**
   * User's email address - unique field
   */
  email: string;

  /**
   * User's first name
   */
  firstName: string;

  /**
   * User's last name
   */
  lastName: string;

  /**
   * User's hashed password (never store plain text passwords!)
   */
  password: string;

  /**
   * User's age
   */
  age?: number;

  /**
   * Timestamp when user was created
   */
  createdAt: Date;

  /**
   * Timestamp of last update
   */
  updatedAt: Date;
}
