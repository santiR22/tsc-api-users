import { Query, Repository } from "./RepositoryTypes";

export interface Posts extends Document {
  title: string;
  description?: string;
  content?: string;
  featureImage?: string;
  author: string;
}

export interface IPostRepository extends Repository<Posts> {}

export interface IPostService {
  createPost(Posts: Posts): Promise<Posts>;
  findPosts(query?: Query): Promise<Posts[]>;
  findPostById(id: string): Promise<Posts | null>;
  updatePost(id: string, Post: Partial<Posts>): Promise<Posts | null>;
  deletePost(id: string): Promise<boolean>;
}
