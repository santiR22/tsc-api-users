import { loginUser, registerUser } from "@controllers/auth/authControllers";
import { getPermissions, verifyToken } from "@middlewares/auth";
import { Router } from "express";
import {
  createUser,
  deleteUser,
  findUsers,
  findUsersById,
  updateUser,
} from "@controllers/usersControllers";
import {
  createRole,
  deleteRole,
  findRoles,
  findRolesById,
  updateRole,
} from "@controllers/rolesControllers";
import {
  createPosts,
  deletePosts,
  findPosts,
  findPostsById,
  updatePosts,
} from "@controllers/postsControllers";
import { checkRoles } from "@middlewares/roles";

const router = Router();

export default () => {
  router.get("/health", (req, res) => {
    res.send("Api is Healthy!!!");
  });

  //Auth
  router.post("/auth/register", checkRoles, registerUser);
  router.post("/auth/login", loginUser);

  //Users routes
  router.get("/users", verifyToken, getPermissions, findUsers);
  router.get("/users/:id", verifyToken, getPermissions, findUsersById);
  router.post("/users", verifyToken, getPermissions, checkRoles, createUser);
  router.put("/users/:id", verifyToken, getPermissions, updateUser);
  router.delete("/users/:id", verifyToken, getPermissions, deleteUser);

  //Roles routes
  router.get("/roles", verifyToken, getPermissions, findRoles);
  router.get("/roles/:id", verifyToken, getPermissions, findRolesById);
  router.post("/roles", verifyToken, getPermissions, createRole);
  router.put("/roles/:id", verifyToken, getPermissions, updateRole);
  router.delete("/roles/:id", verifyToken, getPermissions, deleteRole);

  //Posts routes
  router.get("/posts", findPosts);
  router.get("/posts/:id", findPostsById);
  router.post("/posts", verifyToken, getPermissions, createPosts);
  router.put("/posts/:id", verifyToken, getPermissions, updatePosts);
  router.delete("/posts/:id", verifyToken, getPermissions, deletePosts);

  return router;
};
