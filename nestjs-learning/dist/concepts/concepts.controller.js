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
exports.ConceptsController = void 0;
const common_1 = require("@nestjs/common");
const auth_guard_1 = require("../common/guards/auth.guard");
const custom_interceptors_1 = require("../common/interceptors/custom.interceptors");
const http_exception_filter_1 = require("../common/filters/http-exception.filter");
const custom_decorators_1 = require("../common/decorators/custom.decorators");
let ConceptsController = class ConceptsController {
    showDecorators(user, clientIp, pagination) {
        return {
            message: 'Custom decorators demo',
            currentUser: user,
            clientIp,
            pagination,
        };
    }
    protectedRoute() {
        return {
            message: 'This route is protected by JWT guard',
            data: 'Secret information',
        };
    }
    adminOnlyRoute() {
        return {
            message: 'Only admins can access this',
        };
    }
    diExample() {
        return {
            message: 'Dependency Injection Example',
            explanation: `
        NestJS uses the Inversion of Control (IoC) container to manage dependencies.
        
        1. Services are marked with @Injectable()
        2. They're registered in the module's providers array
        3. Controllers inject them via constructor
        4. NestJS automatically creates instances and manages lifecycle
        
        Benefits:
        - Loose coupling between components
        - Easy to test (mock services)
        - Automatic lifecycle management
        - Singleton pattern by default
      `,
        };
    }
    middlewareInfo() {
        return {
            message: 'Middleware Example',
            explanation: `
        Execution Order:
        1. Global Middleware
        2. Module Middleware
        3. Guards
        4. Interceptors (request phase)
        5. Pipes
        6. Route Handler
        7. Interceptors (response phase)
        8. Exception Filters
        
        Middleware is applied in app.module.ts using configure() method
      `,
        };
    }
    pipesExample(id) {
        return {
            message: 'Pipes validate and transform data',
            receivedId: id,
            idType: typeof id,
            explanation: `
        Pipes are used to:
        1. Validate incoming data
        2. Transform data to the correct type
        3. Apply class-validator decorators in DTOs
        4. Create custom validation rules
        
        Built-in pipes:
        - ValidationPipe: Validates DTOs
        - ParseIntPipe: Converts string to int
        - ParseFloatPipe: Converts string to float
        - ParseBoolPipe: Converts string to boolean
        - ParseUUIDPipe: Validates UUID format
      `,
        };
    }
    interceptorsExample() {
        return {
            message: 'Interceptors hook into request/response lifecycle',
            explanation: `
        Interceptors can:
        1. Log requests and responses
        2. Transform response data
        3. Implement caching
        4. Handle errors
        5. Measure performance
        
        Applied with @UseInterceptors() decorator
      `,
        };
    }
    exceptionExample(code) {
        if (code === '404') {
            throw new Error('Not Found');
        }
        return {
            message: 'Exception handling example',
            code,
        };
    }
    queryExample(name, age, active) {
        return {
            message: 'Query parameters example',
            params: {
                name: name || 'Not provided',
                age: age ? parseInt(age) : 'Not provided',
                active: active === 'true',
            },
            tips: `
        Query parameters are accessed with @Query() decorator.
        They're always strings and need manual type conversion.
        Use ValidationPipe with DTOs for automatic validation.
      `,
        };
    }
    lifecycleDemo(body, user) {
        return {
            message: 'Complete request lifecycle demo',
            flow: [
                '1. Request enters through middleware (logging, auth)',
                '2. Guards verify permissions (JWT validation)',
                '3. Pipes validate/transform data (DTO validation)',
                '4. Handler processes the request (this function)',
                '5. Interceptors can transform response',
                '6. Response sent to client',
                '7. Exceptions caught by filters if errors occur',
            ],
            receivedData: body,
            user,
        };
    }
};
exports.ConceptsController = ConceptsController;
__decorate([
    (0, common_1.Get)('decorators'),
    (0, custom_decorators_1.Public)(),
    __param(0, (0, custom_decorators_1.CurrentUser)()),
    __param(1, (0, custom_decorators_1.Ip)()),
    __param(2, (0, custom_decorators_1.Paginate)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "showDecorators", null);
__decorate([
    (0, common_1.Get)('protected'),
    (0, common_1.UseGuards)(auth_guard_1.JwtGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "protectedRoute", null);
__decorate([
    (0, common_1.Get)('admin-only'),
    (0, common_1.UseGuards)(auth_guard_1.JwtGuard, auth_guard_1.RolesGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "adminOnlyRoute", null);
__decorate([
    (0, common_1.Get)('di-example'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "diExample", null);
__decorate([
    (0, common_1.Get)('middleware-info'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "middlewareInfo", null);
__decorate([
    (0, common_1.Get)('pipes/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "pipesExample", null);
__decorate([
    (0, common_1.Get)('interceptors'),
    (0, common_1.UseInterceptors)(custom_interceptors_1.TransformInterceptor),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "interceptorsExample", null);
__decorate([
    (0, common_1.Get)('exceptions/:code'),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "exceptionExample", null);
__decorate([
    (0, common_1.Get)('query'),
    __param(0, (0, common_1.Query)('name')),
    __param(1, (0, common_1.Query)('age')),
    __param(2, (0, common_1.Query)('active')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "queryExample", null);
__decorate([
    (0, common_1.Post)('lifecycle'),
    (0, common_1.UseGuards)(auth_guard_1.JwtGuard),
    (0, common_1.UseInterceptors)(custom_interceptors_1.LoggingInterceptor),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, custom_decorators_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ConceptsController.prototype, "lifecycleDemo", null);
exports.ConceptsController = ConceptsController = __decorate([
    (0, common_1.Controller)('concepts'),
    (0, common_1.UseInterceptors)(custom_interceptors_1.LoggingInterceptor),
    (0, common_1.UseFilters)(http_exception_filter_1.HttpExceptionFilter)
], ConceptsController);
//# sourceMappingURL=concepts.controller.js.map