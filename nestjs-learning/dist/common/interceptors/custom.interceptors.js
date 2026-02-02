"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var LoggingInterceptor_1, PerformanceInterceptor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformanceInterceptor = exports.CachingInterceptor = exports.TimeoutInterceptor = exports.TransformInterceptor = exports.LoggingInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
let LoggingInterceptor = LoggingInterceptor_1 = class LoggingInterceptor {
    logger = new common_1.Logger(LoggingInterceptor_1.name);
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const { method, url, body } = request;
        const startTime = Date.now();
        this.logger.log(`Incoming Request: ${method} ${url}`);
        if (body && Object.keys(body).length > 0) {
            this.logger.log(`Request Body: ${JSON.stringify(body)}`);
        }
        return next.handle().pipe((0, operators_1.tap)((data) => {
            const duration = Date.now() - startTime;
            this.logger.log(`Response: ${method} ${url} (${duration}ms)`);
        }), (0, operators_1.catchError)((error) => {
            const duration = Date.now() - startTime;
            this.logger.error(`Error: ${method} ${url} (${duration}ms) - ${error.message}`);
            throw error;
        }));
    }
};
exports.LoggingInterceptor = LoggingInterceptor;
exports.LoggingInterceptor = LoggingInterceptor = LoggingInterceptor_1 = __decorate([
    (0, common_1.Injectable)()
], LoggingInterceptor);
let TransformInterceptor = class TransformInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.map)((data) => ({
            success: true,
            data,
            timestamp: new Date().toISOString(),
        })));
    }
};
exports.TransformInterceptor = TransformInterceptor;
exports.TransformInterceptor = TransformInterceptor = __decorate([
    (0, common_1.Injectable)()
], TransformInterceptor);
let TimeoutInterceptor = class TimeoutInterceptor {
    timeout = 5000;
    intercept(context, next) {
        return next.handle().pipe();
    }
};
exports.TimeoutInterceptor = TimeoutInterceptor;
exports.TimeoutInterceptor = TimeoutInterceptor = __decorate([
    (0, common_1.Injectable)()
], TimeoutInterceptor);
let CachingInterceptor = class CachingInterceptor {
    cache = new Map();
    ttl = 60000;
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const { method, url } = request;
        if (method !== 'GET') {
            return next.handle();
        }
        const cacheKey = url;
        const cachedData = this.cache.get(cacheKey);
        if (cachedData && Date.now() - cachedData.timestamp < this.ttl) {
            return new rxjs_1.Observable((observer) => {
                observer.next(cachedData.data);
                observer.complete();
            });
        }
        return next.handle().pipe((0, operators_1.tap)((data) => {
            this.cache.set(cacheKey, { data, timestamp: Date.now() });
        }));
    }
};
exports.CachingInterceptor = CachingInterceptor;
exports.CachingInterceptor = CachingInterceptor = __decorate([
    (0, common_1.Injectable)()
], CachingInterceptor);
let PerformanceInterceptor = PerformanceInterceptor_1 = class PerformanceInterceptor {
    logger = new common_1.Logger(PerformanceInterceptor_1.name);
    intercept(context, next) {
        const startMemory = process.memoryUsage().heapUsed;
        const startTime = performance.now();
        return next.handle().pipe((0, operators_1.tap)(() => {
            const endTime = performance.now();
            const endMemory = process.memoryUsage().heapUsed;
            const duration = endTime - startTime;
            const memoryDelta = (endMemory - startMemory) / 1024 / 1024;
            this.logger.log(`Performance: ${duration.toFixed(2)}ms, Memory Delta: ${memoryDelta.toFixed(2)}MB`);
        }));
    }
};
exports.PerformanceInterceptor = PerformanceInterceptor;
exports.PerformanceInterceptor = PerformanceInterceptor = PerformanceInterceptor_1 = __decorate([
    (0, common_1.Injectable)()
], PerformanceInterceptor);
//# sourceMappingURL=custom.interceptors.js.map