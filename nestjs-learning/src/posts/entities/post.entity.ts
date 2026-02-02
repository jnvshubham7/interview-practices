/**
 * POST ENTITY
 */

export class Post {
  id: string;
  title: string;
  content: string;
  tags: string[];
  summary?: string;
  userId: string; // Reference to user
  createdAt: Date;
  updatedAt: Date;
  viewCount: number;
}
