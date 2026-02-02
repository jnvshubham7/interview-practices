/**
 * POSTS SERVICE
 * 
 * Demonstrates:
 * - SOLID principles
 * - Single Responsibility
 * - Business logic encapsulation
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { Post } from './entities/post.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PostsService {
  private posts: Post[] = [];

  create(userId: string, createPostDto: CreatePostDto): Post {
    const post: Post = {
      id: uuidv4(),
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

  findAll(userId?: string): Post[] {
    if (userId) {
      return this.posts.filter((post) => post.userId === userId);
    }
    return this.posts;
  }

  findOne(id: string): Post {
    const post = this.posts.find((p) => p.id === id);

    if (!post) {
      throw new NotFoundException(`Post ${id} not found`);
    }

    // Increment view count
    post.viewCount++;

    return post;
  }

  update(id: string, updateData: Partial<CreatePostDto>): Post {
    const post = this.findOne(id);
    Object.assign(post, updateData);
    post.updatedAt = new Date();
    return post;
  }

  remove(id: string): Post {
    const post = this.findOne(id);
    this.posts = this.posts.filter((p) => p.id !== id);
    return post;
  }

  /**
   * Search posts by tag
   */
  findByTag(tag: string): Post[] {
    return this.posts.filter((post) =>
      post.tags?.includes(tag.toLowerCase()),
    );
  }

  /**
   * Get trending posts (most viewed)
   */
  getTrending(limit: number = 5): Post[] {
    return this.posts
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, limit);
  }

  /**
   * Get posts by date range
   */
  findByDateRange(startDate: Date, endDate: Date): Post[] {
    return this.posts.filter(
      (post) =>
        post.createdAt >= startDate && post.createdAt <= endDate,
    );
  }
}
