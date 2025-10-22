import { PostsRepository } from "@repositories/PostsRepository";
import { PostsService } from "@services/PostsServices";
import { Request, Response } from "express";
import { IPostRepository, IPostService, Posts } from "types/PostTypes";


const postsRepository: IPostRepository = new PostsRepository();
const postsService: IPostService = new PostsService(postsRepository);

export const findPosts = async (req: Request, res: Response) => {
  console.log("req findPosts:>> ", req.currentUser);
  try {
    const Posts = await postsService.findPosts();
    if (Posts.length === 0) return res.status(404).json({ message: "no Posts Found." });

    res.json(Posts);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).json(error);
  }
};

export const findPostsById = async (req: Request, res: Response) => {
  try {
    const Posts = await postsService.findPostById(req.params.id);
    if (!Posts) return res.status(404).json({ message: "Not role Found" });

    res.json(Posts);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).json(error);
  }
};

export const createPosts = async (req: Request, res: Response) => {
  try {
    const newPost: Posts = req.body;
    const result = await postsService.createPost(newPost);

    res.status(201).json(result);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(400).json(error);
  }
};

export const updatePosts = async (req: Request, res: Response) => {
  try {
    const Posts = await postsService.updatePost(req.params.id, req.body);
    if (!Posts) return res.status(404).json({ message: "Not user Found" });

    res.json(Posts);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).json(error);
  }
};

export const deletePosts = async (req: Request, res: Response) => {
  try {
    const Posts = await postsService.deletePost(req.params.id);
    if (!Posts) return res.status(404).json({ message: "Not user Found" });

    res.json(Posts);
  } catch (error) {
    console.log("error :>> ", error);
    res.status(500).json(error);
  }
};