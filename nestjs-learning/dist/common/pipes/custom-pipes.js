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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UuidValidationPipe = exports.EmailValidationPipe = exports.StringValidationPipe = exports.ParseIntPipe = void 0;
const common_1 = require("@nestjs/common");
let ParseIntPipe = class ParseIntPipe {
    transform(value, metadata) {
        const int = parseInt(value, 10);
        if (isNaN(int)) {
            throw new common_1.BadRequestException(`${metadata.data} must be a valid integer`);
        }
        return int;
    }
};
exports.ParseIntPipe = ParseIntPipe;
exports.ParseIntPipe = ParseIntPipe = __decorate([
    (0, common_1.Injectable)()
], ParseIntPipe);
let StringValidationPipe = class StringValidationPipe {
    minLength;
    constructor(minLength = 1) {
        this.minLength = minLength;
    }
    transform(value, metadata) {
        if (!value || value.trim().length === 0) {
            throw new common_1.BadRequestException(`${metadata.data} cannot be empty`);
        }
        if (value.length < this.minLength) {
            throw new common_1.BadRequestException(`${metadata.data} must be at least ${this.minLength} characters`);
        }
        return value.trim();
    }
};
exports.StringValidationPipe = StringValidationPipe;
exports.StringValidationPipe = StringValidationPipe = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [Number])
], StringValidationPipe);
let EmailValidationPipe = class EmailValidationPipe {
    emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    transform(value, metadata) {
        if (!this.emailRegex.test(value)) {
            throw new common_1.BadRequestException(`${metadata.data} must be a valid email address`);
        }
        return value.toLowerCase();
    }
};
exports.EmailValidationPipe = EmailValidationPipe;
exports.EmailValidationPipe = EmailValidationPipe = __decorate([
    (0, common_1.Injectable)()
], EmailValidationPipe);
let UuidValidationPipe = class UuidValidationPipe {
    uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    transform(value, metadata) {
        if (!this.uuidRegex.test(value)) {
            throw new common_1.BadRequestException(`${metadata.data} must be a valid UUID`);
        }
        return value;
    }
};
exports.UuidValidationPipe = UuidValidationPipe;
exports.UuidValidationPipe = UuidValidationPipe = __decorate([
    (0, common_1.Injectable)()
], UuidValidationPipe);
//# sourceMappingURL=custom-pipes.js.map