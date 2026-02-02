"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitGuard = exports.RolesGuard = exports.JwtGuard = void 0;
const common_1 = require("@nestjs/common");
let JwtGuard = class JwtGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = request.headers.authorization;
        if (!token) {
            throw new common_1.UnauthorizedException('No token provided');
        }
        if (!token.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Invalid token format');
        }
        request.user = { id: '1', email: 'user@example.com' };
        return true;
    }
};
exports.JwtGuard = JwtGuard;
exports.JwtGuard = JwtGuard = __decorate([
    (0, common_1.Injectable)()
], JwtGuard);
let RolesGuard = class RolesGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if (user && user.role === 'admin') {
            return true;
        }
        throw new common_1.UnauthorizedException('Only admins can access this resource');
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)()
], RolesGuard);
let RateLimitGuard = class RateLimitGuard {
    requestCounts = new Map();
    LIMIT = 10;
    WINDOW_MS = 60000;
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const clientIp = request.ip;
        const now = Date.now();
        if (!this.requestCounts.has(clientIp)) {
            this.requestCounts.set(clientIp, []);
        }
        const timestamps = this.requestCounts.get(clientIp) || [];
        const validTimestamps = timestamps.filter((timestamp) => now - timestamp < this.WINDOW_MS);
        if (validTimestamps.length >= this.LIMIT) {
            throw new common_1.UnauthorizedException('Rate limit exceeded');
        }
        validTimestamps.push(now);
        this.requestCounts.set(clientIp, validTimestamps);
        return true;
    }
};
exports.RateLimitGuard = RateLimitGuard;
exports.RateLimitGuard = RateLimitGuard = __decorate([
    (0, common_1.Injectable)()
], RateLimitGuard);
//# sourceMappingURL=auth.guard.js.map