/**
 * ADVANCED PATTERNS IN NESTJS
 * 
 * This file demonstrates advanced concepts and patterns
 */

// ============================================================================
// PLACEHOLDER CLASSES FOR EXAMPLES
// ============================================================================

class ServiceA {
  process(data: any) { return data; }
}
class ServiceB {
  transform(data: any) { return data; }
}
class LoggerService {
  log(message: string) {}
}

// ============================================================================
// 1. ADVANCED DEPENDENCY INJECTION
// ============================================================================

/**
 * Constructor-based Injection (Most Common)
 */
export class ServiceWithConstructorInjection {
  constructor(
    private readonly serviceA: ServiceA,
    private readonly serviceB: ServiceB,
  ) {}
}

/**
 * Property-based Injection
 */
import { Inject } from '@nestjs/common';

export class ServiceWithPropertyInjection {
  @Inject()
  private readonly serviceA: ServiceA;
}

/**
 * Named Token Injection
 */
export class ServiceWithToken {
  constructor(
    @Inject('SERVICE_TOKEN')
    private readonly service: ServiceA,
  ) {}
}

// Module configuration for token
export const serviceProvider = {
  provide: 'SERVICE_TOKEN',
  useClass: ServiceA,
};

/**
 * Factory-based Injection
 */
export const serviceFactory = {
  provide: ServiceA,
  useFactory: () => {
    return new ServiceA(); // Can add complex initialization logic
  },
};

// ============================================================================
// 2. CUSTOM PROVIDERS
// ============================================================================

/**
 * Class Provider - Default
 */
const classProvider = {
  provide: ServiceA,
  useClass: ServiceA,
};

/**
 * Value Provider
 */
const valueProvider = {
  provide: 'CONFIG',
  useValue: { apiUrl: 'http://localhost:3000' },
};

/**
 * Factory Provider
 */
const factoryProvider = {
  provide: 'RANDOM_NUMBER',
  useFactory: () => Math.random(),
};

/**
 * Async Factory Provider
 */
const asyncFactoryProvider = {
  provide: 'ASYNC_DATA',
  useFactory: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve('Async data'), 1000);
    });
  },
};

// ============================================================================
// 3. DYNAMIC MODULES
// ============================================================================

/**
 * Create a reusable module that accepts configuration
 */
import { DynamicModule } from '@nestjs/common';

export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
}

export class DatabaseModule {
  static forRoot(config: DatabaseConfig): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [
        {
          provide: 'DATABASE_CONFIG',
          useValue: config,
        },
        // Database service that uses the config
        {
          provide: 'DATABASE_CONNECTION',
          useFactory: (dbConfig: DatabaseConfig) => {
            // Connect to database with config
            console.log(`Connecting to ${dbConfig.host}:${dbConfig.port}`);
          },
          inject: ['DATABASE_CONFIG'],
        },
      ],
      exports: ['DATABASE_CONNECTION'],
    };
  }

  static forFeature(models: string[]): DynamicModule {
    return {
      module: DatabaseModule,
      providers: models.map((model) => ({
        provide: `${model}_REPOSITORY`,
        useValue: {},
      })),
      exports: models.map((model) => `${model}_REPOSITORY`),
    };
  }
}

// Usage in app.module.ts:
// DatabaseModule.forRoot({ host: 'localhost', port: 5432, username: 'admin' })

// ============================================================================
// 4. SCOPED PROVIDERS
// ============================================================================

/**
 * Providers with different lifetimes
 */
import { Scope, Injectable as NestInjectable } from '@nestjs/common';

/**
 * Singleton - Single instance for entire application (default)
 */
@NestInjectable()
export class SingletonService {
  private randomId = Math.random();
}

/**
 * Transient - New instance for each injection
 */
@NestInjectable({ scope: Scope.TRANSIENT })
export class TransientService {
  private randomId = Math.random(); // Different for each instance
}

/**
 * Request - New instance per request
 */
@NestInjectable({ scope: Scope.REQUEST })
export class RequestScopedService {
  private randomId = Math.random(); // Different for each request
}

// ============================================================================
// 5. LIFECYCLE HOOKS
// ============================================================================

import { OnModuleInit, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';

/**
 * Service with lifecycle hooks
 */
export class ServiceWithLifecycles
  implements OnModuleInit, OnApplicationBootstrap, OnApplicationShutdown
{
  onModuleInit() {
    // Called when module is initialized
    console.log('Module initialized');
  }

  onApplicationBootstrap() {
    // Called after application is fully bootstrapped
    console.log('Application bootstrapped');
  }

  onApplicationShutdown(signal?: string) {
    // Called when application shuts down
    console.log('Application shutting down:', signal);
  }
}

// ============================================================================
// 6. ASYNC INITIALIZATION
// ============================================================================

export class AsyncInitService implements OnModuleInit {
  private data: any;

  async onModuleInit() {
    // Wait for async operations during module initialization
    this.data = await this.fetchData();
  }

  private async fetchData() {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ id: 1, name: 'Data' }), 1000);
    });
  }
}

// ============================================================================
// 7. REPOSITORY PATTERN
// ============================================================================

/**
 * Generic repository interface
 */
export interface IRepository<T> {
  create(entity: T): Promise<T>;
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  update(id: string, entity: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}

/**
 * Abstract repository implementation
 */
export abstract class AbstractRepository<T> implements IRepository<T> {
  abstract create(entity: T): Promise<T>;
  abstract findAll(): Promise<T[]>;
  abstract findById(id: string): Promise<T | null>;
  abstract update(id: string, entity: Partial<T>): Promise<T>;
  abstract delete(id: string): Promise<void>;
}

// ============================================================================
// 8. ADVANCED DECORATORS
// ============================================================================

/**
 * Custom method decorator for caching
 */
import { SetMetadata } from '@nestjs/common';

export const Cacheable = (ttl: number = 60000) => {
  return SetMetadata('cache:ttl', ttl);
};

/**
 * Custom method decorator for roles
 */
export const Roles = (...roles: string[]) => {
  return SetMetadata('roles', roles);
};

/**
 * Custom parameter decorator for pagination
 */
import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Pagination = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return {
      page: parseInt(request.query.page || '1', 10),
      limit: Math.min(parseInt(request.query.limit || '10', 10), 100),
    };
  },
);

// ============================================================================
// 9. COMPOSITION ROOT / IOC CONTAINER
// ============================================================================

/**
 * Advanced service composition
 */
export class CompositeService {
  constructor(
    private readonly serviceA: ServiceA,
    private readonly serviceB: ServiceB,
    private readonly repository: AbstractRepository<any>,
  ) {}

  async executeComplexOperation() {
    const data = await this.repository.findAll();
    const processedA = this.serviceA.process(data);
    return this.serviceB.transform(processedA);
  }
}

// ============================================================================
// 10. TESTING WITH DEPENDENCY INJECTION
// ============================================================================

/**
 * Testing with injected dependencies
 */
export class TestableService {
  constructor(private readonly logger: LoggerService) {}

  execute() {
    this.logger.log('Executing...');
    return 'result';
  }
}

// In test file:
/*
describe('TestableService', () => {
  let service: TestableService;
  let mockLogger: jest.Mocked<LoggerService>;

  beforeEach(() => {
    mockLogger = {
      log: jest.fn(),
    } as any;

    service = new TestableService(mockLogger);
  });

  it('should call logger', () => {
    service.execute();
    expect(mockLogger.log).toHaveBeenCalledWith('Executing...');
  });
});
*/

// ============================================================================
// 11. ERROR HANDLING PATTERNS
// ============================================================================

import { HttpException, HttpStatus } from '@nestjs/common';

/**
 * Custom exception class
 */
export class ResourceNotFoundException extends HttpException {
  constructor(resourceName: string, id: string) {
    super(
      `${resourceName} with id ${id} not found`,
      HttpStatus.NOT_FOUND,
    );
  }
}

/**
 * Service with comprehensive error handling
 */
export class RobustService {
  async safeOperation() {
    try {
      return await this.riskOperation();
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        // Handle specific error
        throw error;
      }

      // Handle unexpected error
      throw new HttpException(
        'Internal server error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  private async riskOperation() {
    // Risky operation
    return 'safe';
  }
}

// ============================================================================
// PLACEHOLDER CLASSES FOR EXAMPLES
// ============================================================================

// ServiceA, ServiceB, LoggerService moved to top of file
