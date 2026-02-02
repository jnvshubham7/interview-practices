/**
 * COMMON PATTERNS & EXAMPLES
 * 
 * Real-world examples and patterns used in production NestJS applications
 */

// ============================================================================
// 1. PAGINATION IMPLEMENTATION
// ============================================================================

export interface PaginationOptions {
  page: number;
  limit: number;
  skip: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Service method with pagination
 */
export class PaginatedService {
  private items = Array.from({ length: 100 }, (_, i) => ({ id: i + 1 }));

  paginate<T>(
    items: T[],
    options: PaginationOptions,
  ): PaginatedResponse<T> {
    const total = items.length;
    const paginatedItems = items.slice(
      options.skip,
      options.skip + options.limit,
    );
    const totalPages = Math.ceil(total / options.limit);

    return {
      data: paginatedItems,
      total,
      page: options.page,
      limit: options.limit,
      totalPages,
    };
  }
}

// ============================================================================
// 2. FILTERING & SEARCHING
// ============================================================================

export interface FilterOptions {
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export class FilterService {
  apply<T extends Record<string, any>>(
    items: T[],
    filters: FilterOptions,
  ): T[] {
    let result = items;

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(searchLower),
        ),
      );
    }

    // Filter by status
    if (filters.status) {
      result = result.filter((item) => item.status === filters.status);
    }

    // Sort
    if (filters.sortBy) {
      result.sort((a, b) => {
        const aVal = a[filters.sortBy as string];
        const bVal = b[filters.sortBy as string];
        const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
        return filters.sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }
}

// ============================================================================
// 3. AUDIT TRAIL / LOGGING
// ============================================================================

export interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId: string;
  userId: string;
  changes: Record<string, any>;
  timestamp: Date;
}

export class AuditService {
  private logs: AuditLog[] = [];

  log(
    action: string,
    entity: string,
    entityId: string,
    userId: string,
    changes: Record<string, any>,
  ): AuditLog {
    const log: AuditLog = {
      id: Math.random().toString(),
      action,
      entity,
      entityId,
      userId,
      changes,
      timestamp: new Date(),
    };

    this.logs.push(log);
    return log;
  }

  getEntityHistory(entity: string, entityId: string): AuditLog[] {
    return this.logs.filter(
      (log) => log.entity === entity && log.entityId === entityId,
    );
  }
}

// ============================================================================
// 4. SOFT DELETE PATTERN
// ============================================================================

export interface SoftDeletable {
  id: string;
  name: string;
  deletedAt?: Date;
}

export class SoftDeleteService {
  private items: SoftDeletable[] = [];

  create(name: string): SoftDeletable {
    const item = {
      id: Math.random().toString(),
      name,
    };
    this.items.push(item);
    return item;
  }

  findActive(): SoftDeletable[] {
    return this.items.filter((item) => !item.deletedAt);
  }

  findAll(): SoftDeletable[] {
    return this.items;
  }

  softDelete(id: string): void {
    const item = this.items.find((i) => i.id === id);
    if (item) {
      item.deletedAt = new Date();
    }
  }

  restore(id: string): void {
    const item = this.items.find((i) => i.id === id);
    if (item) {
      delete item.deletedAt;
    }
  }
}

// ============================================================================
// 5. TRANSACTION MANAGEMENT
// ============================================================================

export class TransactionService {
  async executeInTransaction<T>(
    callback: () => Promise<T>,
  ): Promise<T> {
    // Begin transaction
    console.log('Transaction started');

    try {
      const result = await callback();
      // Commit
      console.log('Transaction committed');
      return result;
    } catch (error) {
      // Rollback
      console.log('Transaction rolled back');
      throw error;
    }
  }

  /**
   * Example usage:
   * 
   * await transactionService.executeInTransaction(async () => {
   *   const user = await userService.create(data);
   *   await auditService.log('USER_CREATED', 'User', user.id, userId, {});
   *   return user;
   * });
   */
}

// ============================================================================
// 6. CACHING STRATEGY
// ============================================================================

export class CacheService {
  private cache = new Map<string, { value: any; ttl: number }>();

  set(key: string, value: any, ttl: number = 60000): void {
    this.cache.set(key, {
      value,
      ttl: Date.now() + ttl,
    });
  }

  get<T = any>(key: string): T | null {
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    if (Date.now() > entry.ttl) {
      this.cache.delete(key);
      return null;
    }

    return entry.value;
  }

  remove(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  async getOrSet<T>(
    key: string,
    loader: () => Promise<T>,
    ttl?: number,
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached) {
      return cached;
    }

    const value = await loader();
    this.set(key, value, ttl);
    return value;
  }
}

// ============================================================================
// 7. VALIDATION UTILITIES
// ============================================================================

export class ValidationService {
  /**
   * Compare old and new values to find changes
   */
  findChanges<T extends Record<string, any>>(
    oldData: T,
    newData: T,
  ): Record<string, { old: any; new: any }> {
    const changes: Record<string, { old: any; new: any }> = {};

    for (const key in newData) {
      if (oldData[key] !== newData[key]) {
        changes[key] = {
          old: oldData[key],
          new: newData[key],
        };
      }
    }

    return changes;
  }

  /**
   * Validate email format
   */
  isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  /**
   * Validate password strength
   */
  isStrongPassword(password: string): boolean {
    // At least 8 chars, 1 uppercase, 1 number, 1 special char
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  }

  /**
   * Sanitize input string
   */
  sanitize(input: string): string {
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove HTML tags
      .substring(0, 1000); // Limit length
  }
}

// ============================================================================
// 8. RATE LIMITING
// ============================================================================

export interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Max requests per window
}

export class RateLimitService {
  private clients = new Map<string, { count: number; resetTime: number }>();

  constructor(private readonly config: RateLimitConfig) {}

  isAllowed(clientId: string): boolean {
    const now = Date.now();
    const clientData = this.clients.get(clientId);

    if (!clientData || now > clientData.resetTime) {
      // New or expired
      this.clients.set(clientId, {
        count: 1,
        resetTime: now + this.config.windowMs,
      });
      return true;
    }

    if (clientData.count < this.config.maxRequests) {
      clientData.count++;
      return true;
    }

    return false;
  }

  getRemaining(clientId: string): number {
    const clientData = this.clients.get(clientId);
    if (!clientData || Date.now() > clientData.resetTime) {
      return this.config.maxRequests;
    }
    return Math.max(0, this.config.maxRequests - clientData.count);
  }

  getResetTime(clientId: string): number {
    const clientData = this.clients.get(clientId);
    return clientData?.resetTime || Date.now();
  }
}

// ============================================================================
// 9. EVENT EMISSION
// ============================================================================

/**
 * Simple event emitter implementation
 */
export class EventService {
  private handlers = new Map<string, Array<(data: any) => void>>();

  emit(event: string, data: any): void {
    const eventHandlers = this.handlers.get(event);
    if (eventHandlers) {
      eventHandlers.forEach((handler) => handler(data));
    }
  }

  on(event: string, handler: (data: any) => void): void {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, []);
    }
    this.handlers.get(event)!.push(handler);
  }

  once(event: string, handler: (data: any) => void): void {
    const wrappedHandler = (data: any) => {
      handler(data);
      this.off(event, wrappedHandler);
    };
    this.on(event, wrappedHandler);
  }

  off(event: string, handler: (data: any) => void): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }
}

// Usage:
/*
export class UserService {
  constructor(private readonly eventService: EventService) {}

  async create(data: CreateUserDto) {
    const user = new User(data);
    this.eventService.emit('user.created', user);
    return user;
  }
}

export class NotificationService {
  constructor(private readonly eventService: EventService) {
    this.eventService.on('user.created', (user) => {
      this.sendWelcomeEmail(user);
    });
  }
}
*/

// ============================================================================
// 10. STRUCTURED LOGGING
// ============================================================================

export interface LogContext {
  userId?: string;
  requestId?: string;
  [key: string]: any;
}

export class StructuredLogger {
  private context: LogContext = {};

  setContext(context: LogContext): void {
    this.context = { ...this.context, ...context };
  }

  clearContext(): void {
    this.context = {};
  }

  log(message: string, data?: any): void {
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      level: 'INFO',
      message,
      context: this.context,
      data,
    }));
  }

  error(message: string, error?: Error, data?: any): void {
    console.error(JSON.stringify({
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      message,
      error: error?.message,
      stack: error?.stack,
      context: this.context,
      data,
    }));
  }

  warn(message: string, data?: any): void {
    console.warn(JSON.stringify({
      timestamp: new Date().toISOString(),
      level: 'WARN',
      message,
      context: this.context,
      data,
    }));
  }
}
