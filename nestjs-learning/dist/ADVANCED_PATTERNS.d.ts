declare class ServiceA {
    process(data: any): any;
}
declare class ServiceB {
    transform(data: any): any;
}
declare class LoggerService {
    log(message: string): void;
}
export declare class ServiceWithConstructorInjection {
    private readonly serviceA;
    private readonly serviceB;
    constructor(serviceA: ServiceA, serviceB: ServiceB);
}
export declare class ServiceWithPropertyInjection {
    private readonly serviceA;
}
export declare class ServiceWithToken {
    private readonly service;
    constructor(service: ServiceA);
}
export declare const serviceProvider: {
    provide: string;
    useClass: typeof ServiceA;
};
export declare const serviceFactory: {
    provide: typeof ServiceA;
    useFactory: () => ServiceA;
};
import { DynamicModule } from '@nestjs/common';
export interface DatabaseConfig {
    host: string;
    port: number;
    username: string;
}
export declare class DatabaseModule {
    static forRoot(config: DatabaseConfig): DynamicModule;
    static forFeature(models: string[]): DynamicModule;
}
export declare class SingletonService {
    private randomId;
}
export declare class TransientService {
    private randomId;
}
export declare class RequestScopedService {
    private randomId;
}
import { OnModuleInit, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';
export declare class ServiceWithLifecycles implements OnModuleInit, OnApplicationBootstrap, OnApplicationShutdown {
    onModuleInit(): void;
    onApplicationBootstrap(): void;
    onApplicationShutdown(signal?: string): void;
}
export declare class AsyncInitService implements OnModuleInit {
    private data;
    onModuleInit(): Promise<void>;
    private fetchData;
}
export interface IRepository<T> {
    create(entity: T): Promise<T>;
    findAll(): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    update(id: string, entity: Partial<T>): Promise<T>;
    delete(id: string): Promise<void>;
}
export declare abstract class AbstractRepository<T> implements IRepository<T> {
    abstract create(entity: T): Promise<T>;
    abstract findAll(): Promise<T[]>;
    abstract findById(id: string): Promise<T | null>;
    abstract update(id: string, entity: Partial<T>): Promise<T>;
    abstract delete(id: string): Promise<void>;
}
export declare const Cacheable: (ttl?: number) => import("@nestjs/common").CustomDecorator<string>;
export declare const Roles: (...roles: string[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const Pagination: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare class CompositeService {
    private readonly serviceA;
    private readonly serviceB;
    private readonly repository;
    constructor(serviceA: ServiceA, serviceB: ServiceB, repository: AbstractRepository<any>);
    executeComplexOperation(): Promise<any>;
}
export declare class TestableService {
    private readonly logger;
    constructor(logger: LoggerService);
    execute(): string;
}
import { HttpException } from '@nestjs/common';
export declare class ResourceNotFoundException extends HttpException {
    constructor(resourceName: string, id: string);
}
export declare class RobustService {
    safeOperation(): Promise<string>;
    private riskOperation;
}
export {};
