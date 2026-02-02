"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    getHello() {
        return `
    🚀 Welcome to NestJS Learning Backend!
    
    This is a comprehensive backend demonstrating all NestJS concepts:
    
    📚 Key Areas:
    1. Controllers - Handle HTTP requests
    2. Services - Business logic and data access
    3. Modules - Organize related components
    4. DTOs - Data validation and transformation
    5. Guards - Authentication and authorization
    6. Interceptors - Request/response processing
    7. Middleware - Pre-route processing
    8. Decorators - Custom annotations
    9. Exception Filters - Error handling
    10. Pipes - Data transformation and validation
    
    🔗 Quick Links:
    - GET  /api-info - API information
    - GET  /health - Health check
    - GET  /users - User management
    - GET  /posts - Blog posts
    - GET  /concepts - Learn NestJS concepts
    
    📖 Start exploring at /users or /posts!
    `;
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map