import { IPostRepository, IPostService, Posts } from "types/PostTypes";
import { Query } from "types/RepositoryTypes";

export class PostsService implements IPostService {
  private PostRepository: IPostRepository;

  constructor(PostRepository: IPostRepository) {
    this.PostRepository = PostRepository;
  }

  async createPost(posts: Posts): Promise<Posts> {
    return this.PostRepository.create(posts);
  }
  async findPosts(query?: Query): Promise<Posts[]> {
    return this.PostRepository.find(query);
  }
  async findPostById(id: string): Promise<Posts | null> {
    return this.PostRepository.findById(id);
  }
  async updatePost(id: string, Post: Partial<Posts>): Promise<Posts | null> {
    return this.PostRepository.update(id, Post);
  }
  async deletePost(id: string): Promise<boolean> {
    return this.PostRepository.delete(id);
  }
}
