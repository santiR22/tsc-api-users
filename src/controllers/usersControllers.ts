import { IUserRepository, IUserService, User } from "types/UserTypes";
import { UserRepository } from "@repositories/UserRepository";
import { UserService } from "@services/UserServices";
import { Request, Response } from "express";

const userRepository: IUserRepository = new UserRepository();
const userService: IUserService = new UserService(userRepository);

export const findUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.findUsers();
    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    res.json(users);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const findUsersById = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const user = await userService.findUserById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const user: User = req.body;
    const result = await userService.createUser(user);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const updatedUser: Partial<User> = req.body;
    const result = await userService.updateUser(userId, updatedUser);
    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const result = await userService.deleteUser(userId);
    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json(error);
  }
};
