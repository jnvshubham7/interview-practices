"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let UsersService = class UsersService {
    users = [
        {
            id: '1',
            email: 'john@example.com',
            firstName: 'John',
            lastName: 'Doe',
            password: 'hashed_password_123',
            age: 28,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ];
    create(createUserDto) {
        const existingUser = this.users.find((user) => user.email === createUserDto.email);
        if (existingUser) {
            throw new common_1.BadRequestException('User with this email already exists');
        }
        const newUser = {
            id: (0, uuid_1.v4)(),
            ...createUserDto,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        this.users.push(newUser);
        return newUser;
    }
    findAll() {
        return this.users;
    }
    findOne(id) {
        const user = this.users.find((u) => u.id === id);
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    findByEmail(email) {
        return this.users.find((u) => u.email === email) || null;
    }
    update(id, updateUserDto) {
        const user = this.findOne(id);
        if (updateUserDto.email && updateUserDto.email !== user.email) {
            const emailExists = this.users.some((u) => u.email === updateUserDto.email && u.id !== id);
            if (emailExists) {
                throw new common_1.BadRequestException('This email is already in use');
            }
        }
        Object.assign(user, updateUserDto);
        user.updatedAt = new Date();
        return user;
    }
    remove(id) {
        const user = this.findOne(id);
        this.users = this.users.filter((u) => u.id !== id);
        return user;
    }
    findByAgeRange(minAge, maxAge) {
        return this.users.filter((user) => user.age && user.age >= minAge && user.age <= maxAge);
    }
    searchByName(searchTerm) {
        const term = searchTerm.toLowerCase();
        return this.users.filter((user) => user.firstName.toLowerCase().includes(term) ||
            user.lastName.toLowerCase().includes(term));
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map