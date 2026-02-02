import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(createPostDto: CreatePostDto, user: any): import("./entities/post.entity").Post;
    findAll(userId?: string, tag?: string): import("./entities/post.entity").Post[];
    getTrending(limit?: string): import("./entities/post.entity").Post[];
    findOne(id: string): import("./entities/post.entity").Post;
    update(id: string, updateData: Partial<CreatePostDto>, user: any): import("./entities/post.entity").Post;
    remove(id: string, user: any): import("./entities/post.entity").Post;
    getComments(postId: string): {
        postId: string;
        comments: {
            id: string;
            text: string;
            author: string;
        }[];
    };
}
