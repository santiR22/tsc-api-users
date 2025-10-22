import { RolesRepository } from "@repositories/RolesRepository";
import { RolesService } from "@services/RolesServices";
import { NextFunction, Request, Response } from "express";
import { IRolesRepository, IRolesService } from "types/RoleTypes";

const rolesRepository: IRolesRepository = new RolesRepository();
const rolesService: IRolesService = new RolesService(rolesRepository);

export const checkRoles = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  // - Si no viene el role, crear un role "user" por default
  const roles: string[] = req.body && req.body?.roles ? req.body.roles : [];
  const role = Array.isArray(roles) && roles.length !== 0 ? roles : ["user"];
  console.log("req.body :>>", role);

  try {
    // si viene el role, revisar en la bd que ese role exista
    const findRoles = await rolesService.findRoles({ name: { $in: role } });

    // si el role no existe y retornamos un error.
    if (!findRoles || findRoles.length === 0) {
      return res.status(404).json({ message: "Role not found" });
    }

    req.body.roles = findRoles.map((r) => r._id);

    console.log("re.body.roles ->> ", req.body.roles);

    // si el rol existe, continuar.
    next();
  } catch (error) {
    console.log("error :>> ", error);
    res.status(400).json({ message: "Invalid roles" });
  }

  //   next();
};
