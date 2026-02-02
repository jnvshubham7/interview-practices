"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Throttle = exports.Public = exports.Paginate = exports.Ip = exports.CurrentUser = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentUser = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
});
exports.Ip = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return request.ip;
});
exports.Paginate = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const page = Math.max(1, parseInt(request.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(request.query.limit) || 10));
    return {
        page,
        limit,
        skip: (page - 1) * limit,
    };
});
const common_2 = require("@nestjs/common");
const Public = () => (0, common_2.SetMetadata)('isPublic', true);
exports.Public = Public;
const Throttle = (limit, windowMs) => (0, common_2.SetMetadata)('throttle', { limit, windowMs });
exports.Throttle = Throttle;
//# sourceMappingURL=custom.decorators.js.map