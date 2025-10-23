import { UserRepository } from "@repositories/UserRepository";
import { UserService } from "@services/UserServices";
import { NextFunction, Request, Response } from "express";
import { IUserRepository, IUserService, User } from "types/UserTypes";
import jwt from "jsonwebtoken";
import { Method, permissions } from "../types/PermissionsTypes";

const userRepository: IUserRepository = new UserRepository();
const userService: IUserService = new UserService(userRepository);

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const jwtSecret = process.env.JWT_SECRET as string;
  const token = req.headers.authorization?.replace(/^Bearer\s+/, "") as string;

  try {
    const verify = jwt.verify(token, jwtSecret) as User;
    const getUser = await userService.findUserById(verify.id);
    if (!getUser) return res.status(400).json({ message: "Invalid token" });

    req.currentUser = getUser;
    next();
  } catch (error: any) {
    console.log("error :>> ", error);
    return res.status(401).send(error.message);
  }
};

export const getPermissions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Obtener los roles (desde el currentUser)
  // Obtener el metodo http de la peticion
  const { currentUser, method, path } = req;
  const { roles } = currentUser;

  // Obtener el path/modulos (usuarios - roles - posts)
  const currentModule = path.replace(/^\/([^\/]+).*/, "$1");

  // Conseguir en los permisos el metodo que coincida para obtener el objeto que contiene el scope
  const findMethod = permissions.find(
    (x) => x.method === Method[method as keyof typeof Method]
  );

  // Armar el permiso correspondiente al scope en el momento de la petición
  if (
    !findMethod?.permissions.includes(`${currentModule}_${findMethod.scope}`)
  ) {
    findMethod?.permissions.push(`${currentModule}_${findMethod.scope}`);
  }

  // Obtener todos los permisos de los roles del usuario
  const mergedRolesPermissions = [
    ...new Set(roles?.flatMap((role) => role.permissions) ?? []),
  ];

  // Verificar si el usuario tiene permisos
  let userPermissions: string[] = [];
  if (currentUser.permissions?.length !== 0) {
    userPermissions = currentUser.permissions!;
  }else {
    userPermissions = mergedRolesPermissions;
  }

  // comparar los permisos armados en el scope con los permisos de los roles del usuario
  const permissionsGranted = findMethod?.permissions.find((x) =>
    mergedRolesPermissions.includes(x)
  );

  // si no hay match, regresamos un error unauthorized
  if (!permissionsGranted) {
    return res
      .status(401)
      .json({ message: "Unauthorized - No tienes permisos" });
  }
  next();

  // console.log("currentUser ->> ", currentUser);
  // console.log("method ->> ", method);
  // console.log("path ->> ", path);
  // console.log("currentModule ->> ", currentModule);
  // console.log("findMethod ->> ", findMethod);
  // console.log("rolesPermission ->> ", mergedRolesPermissions);
  // console.log("permissionsGranted ->> ", permissionsGranted);
};
