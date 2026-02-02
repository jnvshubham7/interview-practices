/**
 * POSTS CONTROLLER
 * 
 * Demonstrates advanced routing and request handling
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  UseGuards,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { JwtGuard } from '../common/guards/auth.guard';
import { LoggingInterceptor } from '../common/interceptors/custom.interceptors';
import { CurrentUser, Public } from '../common/decorators/custom.decorators';

@Controller('posts')
@UseInterceptors(LoggingInterceptor)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  /**
   * POST /posts
   * Create a new post
   * Requires authentication
   */
  @Post()
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createPostDto: CreatePostDto, @CurrentUser() user: any) {
    return this.postsService.create(user.id, createPostDto);
  }

  /**
   * GET /posts
   * Get all posts with optional filters
   * Public endpoint - no authentication required
   */
  @Get()
  @Public()
  findAll(@Query('userId') userId?: string, @Query('tag') tag?: string) {
    if (tag) {
      return this.postsService.findByTag(tag);
    }

    return this.postsService.findAll(userId);
  }

  /**
   * GET /posts/trending
   * Get trending posts (most viewed)
   */
  @Get('trending')
  @Public()
  getTrending(@Query('limit') limit: string = '5') {
    return this.postsService.getTrending(parseInt(limit, 10));
  }

  /**
   * GET /posts/:id
   * Get a specific post by ID
   */
  @Get(':id')
  @Public()
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  /**
   * PUT /posts/:id
   * Update a post
   * Requires authentication
   */
  @Put(':id')
  @UseGuards(JwtGuard)
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreatePostDto>,
    @CurrentUser() user: any,
  ) {
    // In a real app, verify user owns the post
    return this.postsService.update(id, updateData);
  }

  /**
   * DELETE /posts/:id
   * Delete a post
   * Requires authentication
   */
  @Delete(':id')
  @UseGuards(JwtGuard)
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    // In a real app, verify user owns the post
    return this.postsService.remove(id);
  }

  /**
   * GET /posts/:id/comments
   * Get comments for a post
   * Example of nested resource routing
   */
  @Get(':id/comments')
  @Public()
  getComments(@Param('id') postId: string) {
    // This would typically call a CommentsService
    return {
      postId,
      comments: [
        { id: '1', text: 'Great post!', author: 'user1' },
        { id: '2', text: 'Thanks for sharing', author: 'user2' },
      ],
    };
  }
}
