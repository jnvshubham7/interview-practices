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
export declare class PaginatedService {
    private items;
    paginate<T>(items: T[], options: PaginationOptions): PaginatedResponse<T>;
}
export interface FilterOptions {
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
export declare class FilterService {
    apply<T extends Record<string, any>>(items: T[], filters: FilterOptions): T[];
}
export interface AuditLog {
    id: string;
    action: string;
    entity: string;
    entityId: string;
    userId: string;
    changes: Record<string, any>;
    timestamp: Date;
}
export declare class AuditService {
    private logs;
    log(action: string, entity: string, entityId: string, userId: string, changes: Record<string, any>): AuditLog;
    getEntityHistory(entity: string, entityId: string): AuditLog[];
}
export interface SoftDeletable {
    id: string;
    name: string;
    deletedAt?: Date;
}
export declare class SoftDeleteService {
    private items;
    create(name: string): SoftDeletable;
    findActive(): SoftDeletable[];
    findAll(): SoftDeletable[];
    softDelete(id: string): void;
    restore(id: string): void;
}
export declare class TransactionService {
    executeInTransaction<T>(callback: () => Promise<T>): Promise<T>;
}
export declare class CacheService {
    private cache;
    set(key: string, value: any, ttl?: number): void;
    get<T = any>(key: string): T | null;
    remove(key: string): void;
    clear(): void;
    getOrSet<T>(key: string, loader: () => Promise<T>, ttl?: number): Promise<T>;
}
export declare class ValidationService {
    findChanges<T extends Record<string, any>>(oldData: T, newData: T): Record<string, {
        old: any;
        new: any;
    }>;
    isValidEmail(email: string): boolean;
    isStrongPassword(password: string): boolean;
    sanitize(input: string): string;
}
export interface RateLimitConfig {
    windowMs: number;
    maxRequests: number;
}
export declare class RateLimitService {
    private readonly config;
    private clients;
    constructor(config: RateLimitConfig);
    isAllowed(clientId: string): boolean;
    getRemaining(clientId: string): number;
    getResetTime(clientId: string): number;
}
export declare class EventService {
    private handlers;
    emit(event: string, data: any): void;
    on(event: string, handler: (data: any) => void): void;
    once(event: string, handler: (data: any) => void): void;
    off(event: string, handler: (data: any) => void): void;
}
export interface LogContext {
    userId?: string;
    requestId?: string;
    [key: string]: any;
}
export declare class StructuredLogger {
    private context;
    setContext(context: LogContext): void;
    clearContext(): void;
    log(message: string, data?: any): void;
    error(message: string, error?: Error, data?: any): void;
    warn(message: string, data?: any): void;
}
