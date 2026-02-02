"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostsService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let PostsService = class PostsService {
    posts = [];
    create(userId, createPostDto) {
        const post = {
            id: (0, uuid_1.v4)(),
            ...createPostDto,
            tags: createPostDto.tags || [],
            userId,
            createdAt: new Date(),
            updatedAt: new Date(),
            viewCount: 0,
        };
        this.posts.push(post);
        return post;
    }
    findAll(userId) {
        if (userId) {
            return this.posts.filter((post) => post.userId === userId);
        }
        return this.posts;
    }
    findOne(id) {
        const post = this.posts.find((p) => p.id === id);
        if (!post) {
            throw new common_1.NotFoundException(`Post ${id} not found`);
        }
        post.viewCount++;
        return post;
    }
    update(id, updateData) {
        const post = this.findOne(id);
        Object.assign(post, updateData);
        post.updatedAt = new Date();
        return post;
    }
    remove(id) {
        const post = this.findOne(id);
        this.posts = this.posts.filter((p) => p.id !== id);
        return post;
    }
    findByTag(tag) {
        return this.posts.filter((post) => post.tags?.includes(tag.toLowerCase()));
    }
    getTrending(limit = 5) {
        return this.posts
            .sort((a, b) => b.viewCount - a.viewCount)
            .slice(0, limit);
    }
    findByDateRange(startDate, endDate) {
        return this.posts.filter((post) => post.createdAt >= startDate && post.createdAt <= endDate);
    }
};
exports.PostsService = PostsService;
exports.PostsService = PostsService = __decorate([
    (0, common_1.Injectable)()
], PostsService);
//# sourceMappingURL=posts.service.js.map