"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RobustService = exports.ResourceNotFoundException = exports.TestableService = exports.CompositeService = exports.Pagination = exports.Roles = exports.Cacheable = exports.AbstractRepository = exports.AsyncInitService = exports.ServiceWithLifecycles = exports.RequestScopedService = exports.TransientService = exports.SingletonService = exports.DatabaseModule = exports.serviceFactory = exports.serviceProvider = exports.ServiceWithToken = exports.ServiceWithPropertyInjection = exports.ServiceWithConstructorInjection = void 0;
class ServiceA {
    process(data) { return data; }
}
class ServiceB {
    transform(data) { return data; }
}
class LoggerService {
    log(message) { }
}
class ServiceWithConstructorInjection {
    serviceA;
    serviceB;
    constructor(serviceA, serviceB) {
        this.serviceA = serviceA;
        this.serviceB = serviceB;
    }
}
exports.ServiceWithConstructorInjection = ServiceWithConstructorInjection;
const common_1 = require("@nestjs/common");
class ServiceWithPropertyInjection {
    serviceA;
}
exports.ServiceWithPropertyInjection = ServiceWithPropertyInjection;
__decorate([
    (0, common_1.Inject)(),
    __metadata("design:type", ServiceA)
], ServiceWithPropertyInjection.prototype, "serviceA", void 0);
let ServiceWithToken = class ServiceWithToken {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.ServiceWithToken = ServiceWithToken;
exports.ServiceWithToken = ServiceWithToken = __decorate([
    __param(0, (0, common_1.Inject)('SERVICE_TOKEN')),
    __metadata("design:paramtypes", [ServiceA])
], ServiceWithToken);
exports.serviceProvider = {
    provide: 'SERVICE_TOKEN',
    useClass: ServiceA,
};
exports.serviceFactory = {
    provide: ServiceA,
    useFactory: () => {
        return new ServiceA();
    },
};
const classProvider = {
    provide: ServiceA,
    useClass: ServiceA,
};
const valueProvider = {
    provide: 'CONFIG',
    useValue: { apiUrl: 'http://localhost:3000' },
};
const factoryProvider = {
    provide: 'RANDOM_NUMBER',
    useFactory: () => Math.random(),
};
const asyncFactoryProvider = {
    provide: 'ASYNC_DATA',
    useFactory: async () => {
        return new Promise((resolve) => {
            setTimeout(() => resolve('Async data'), 1000);
        });
    },
};
class DatabaseModule {
    static forRoot(config) {
        return {
            module: DatabaseModule,
            providers: [
                {
                    provide: 'DATABASE_CONFIG',
                    useValue: config,
                },
                {
                    provide: 'DATABASE_CONNECTION',
                    useFactory: (dbConfig) => {
                        console.log(`Connecting to ${dbConfig.host}:${dbConfig.port}`);
                    },
                    inject: ['DATABASE_CONFIG'],
                },
            ],
            exports: ['DATABASE_CONNECTION'],
        };
    }
    static forFeature(models) {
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
exports.DatabaseModule = DatabaseModule;
const common_2 = require("@nestjs/common");
let SingletonService = class SingletonService {
    randomId = Math.random();
};
exports.SingletonService = SingletonService;
exports.SingletonService = SingletonService = __decorate([
    (0, common_2.Injectable)()
], SingletonService);
let TransientService = class TransientService {
    randomId = Math.random();
};
exports.TransientService = TransientService;
exports.TransientService = TransientService = __decorate([
    (0, common_2.Injectable)({ scope: common_2.Scope.TRANSIENT })
], TransientService);
let RequestScopedService = class RequestScopedService {
    randomId = Math.random();
};
exports.RequestScopedService = RequestScopedService;
exports.RequestScopedService = RequestScopedService = __decorate([
    (0, common_2.Injectable)({ scope: common_2.Scope.REQUEST })
], RequestScopedService);
class ServiceWithLifecycles {
    onModuleInit() {
        console.log('Module initialized');
    }
    onApplicationBootstrap() {
        console.log('Application bootstrapped');
    }
    onApplicationShutdown(signal) {
        console.log('Application shutting down:', signal);
    }
}
exports.ServiceWithLifecycles = ServiceWithLifecycles;
class AsyncInitService {
    data;
    async onModuleInit() {
        this.data = await this.fetchData();
    }
    async fetchData() {
        return new Promise((resolve) => {
            setTimeout(() => resolve({ id: 1, name: 'Data' }), 1000);
        });
    }
}
exports.AsyncInitService = AsyncInitService;
class AbstractRepository {
}
exports.AbstractRepository = AbstractRepository;
const common_3 = require("@nestjs/common");
const Cacheable = (ttl = 60000) => {
    return (0, common_3.SetMetadata)('cache:ttl', ttl);
};
exports.Cacheable = Cacheable;
const Roles = (...roles) => {
    return (0, common_3.SetMetadata)('roles', roles);
};
exports.Roles = Roles;
const common_4 = require("@nestjs/common");
exports.Pagination = (0, common_4.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return {
        page: parseInt(request.query.page || '1', 10),
        limit: Math.min(parseInt(request.query.limit || '10', 10), 100),
    };
});
class CompositeService {
    serviceA;
    serviceB;
    repository;
    constructor(serviceA, serviceB, repository) {
        this.serviceA = serviceA;
        this.serviceB = serviceB;
        this.repository = repository;
    }
    async executeComplexOperation() {
        const data = await this.repository.findAll();
        const processedA = this.serviceA.process(data);
        return this.serviceB.transform(processedA);
    }
}
exports.CompositeService = CompositeService;
class TestableService {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    execute() {
        this.logger.log('Executing...');
        return 'result';
    }
}
exports.TestableService = TestableService;
const common_5 = require("@nestjs/common");
class ResourceNotFoundException extends common_5.HttpException {
    constructor(resourceName, id) {
        super(`${resourceName} with id ${id} not found`, common_5.HttpStatus.NOT_FOUND);
    }
}
exports.ResourceNotFoundException = ResourceNotFoundException;
class RobustService {
    async safeOperation() {
        try {
            return await this.riskOperation();
        }
        catch (error) {
            if (error instanceof ResourceNotFoundException) {
                throw error;
            }
            throw new common_5.HttpException('Internal server error', common_5.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async riskOperation() {
        return 'safe';
    }
}
exports.RobustService = RobustService;
//# sourceMappingURL=ADVANCED_PATTERNS.js.map