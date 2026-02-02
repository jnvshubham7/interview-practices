import { CreatePostDto } from './dto/create-post.dto';
import { Post } from './entities/post.entity';
export declare class PostsService {
    private posts;
    create(userId: string, createPostDto: CreatePostDto): Post;
    findAll(userId?: string): Post[];
    findOne(id: string): Post;
    update(id: string, updateData: Partial<CreatePostDto>): Post;
    remove(id: string): Post;
    findByTag(tag: string): Post[];
    getTrending(limit?: number): Post[];
    findByDateRange(startDate: Date, endDate: Date): Post[];
}
