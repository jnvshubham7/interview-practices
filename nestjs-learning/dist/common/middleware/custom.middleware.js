"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var RequestLoggingMiddleware_1, AuthMiddleware_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompressionMiddleware = exports.RequestParsingMiddleware = exports.CorsMiddleware = exports.AuthMiddleware = exports.RequestLoggingMiddleware = void 0;
const common_1 = require("@nestjs/common");
let RequestLoggingMiddleware = RequestLoggingMiddleware_1 = class RequestLoggingMiddleware {
    logger = new common_1.Logger(RequestLoggingMiddleware_1.name);
    use(req, res, next) {
        const { method, originalUrl, body } = req;
        const startTime = Date.now();
        this.logger.log(`→ ${method} ${originalUrl}`);
        res.on('finish', () => {
            const duration = Date.now() - startTime;
            const { statusCode } = res;
            this.logger.log(`← ${method} ${originalUrl} ${statusCode} (${duration}ms)`);
        });
        next();
    }
};
exports.RequestLoggingMiddleware = RequestLoggingMiddleware;
exports.RequestLoggingMiddleware = RequestLoggingMiddleware = RequestLoggingMiddleware_1 = __decorate([
    (0, common_1.Injectable)()
], RequestLoggingMiddleware);
let AuthMiddleware = AuthMiddleware_1 = class AuthMiddleware {
    logger = new common_1.Logger(AuthMiddleware_1.name);
    use(req, res, next) {
        const token = req.headers.authorization?.split(' ')[1];
        if (token) {
            const user = { id: '1', email: 'user@example.com' };
            req.user = user;
            this.logger.log('User authenticated: ' + user.email);
        }
        next();
    }
};
exports.AuthMiddleware = AuthMiddleware;
exports.AuthMiddleware = AuthMiddleware = AuthMiddleware_1 = __decorate([
    (0, common_1.Injectable)()
], AuthMiddleware);
let CorsMiddleware = class CorsMiddleware {
    use(req, res, next) {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
        res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        if (req.method === 'OPTIONS') {
            res.sendStatus(200);
        }
        else {
            next();
        }
    }
};
exports.CorsMiddleware = CorsMiddleware;
exports.CorsMiddleware = CorsMiddleware = __decorate([
    (0, common_1.Injectable)()
], CorsMiddleware);
let RequestParsingMiddleware = class RequestParsingMiddleware {
    use(req, res, next) {
        if (req.is('application/json') && Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Empty body' });
        }
        req.timestamp = new Date();
        next();
    }
};
exports.RequestParsingMiddleware = RequestParsingMiddleware;
exports.RequestParsingMiddleware = RequestParsingMiddleware = __decorate([
    (0, common_1.Injectable)()
], RequestParsingMiddleware);
let CompressionMiddleware = class CompressionMiddleware {
    use(req, res, next) {
        const acceptEncoding = req.headers['accept-encoding'];
        if (acceptEncoding?.includes('gzip')) {
            res.setHeader('Content-Encoding', 'gzip');
        }
        next();
    }
};
exports.CompressionMiddleware = CompressionMiddleware;
exports.CompressionMiddleware = CompressionMiddleware = __decorate([
    (0, common_1.Injectable)()
], CompressionMiddleware);
//# sourceMappingURL=custom.middleware.js.map