import { IRolesRepository, IRolesService, Roles } from "types/RoleTypes";
import { RolesRepository } from "@repositories/RolesRepository";
import { RolesService } from "@services/RolesServices";
import { Request, Response } from "express";

const roleRepository: IRolesRepository = new RolesRepository();
const rolesService: IRolesService = new RolesService(roleRepository);

export const findRoles = async (req: Request, res: Response) => {
  try {
    const roles = await rolesService.findRoles();
    if (roles.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    res.json(roles);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const findRolesById = async (req: Request, res: Response) => {
  try {
    const roleId = req.params.id;
    const role = await rolesService.findRolesById(roleId);
    if (!role) {
      return res.status(404).json({ message: "role not found" });
    }
    res.json(role);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const createRole = async (req: Request, res: Response) => {
  try {
    const newRole: Roles = req.body;
    const result = await rolesService.createRoles(newRole);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateRole = async (req: Request, res: Response) => {
  try {
    const roleId = req.params.id;
    const updatedRole: Partial<Roles> = req.body;
    const result = await rolesService.updateRoles(roleId, updatedRole);
    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteRole = async (req: Request, res: Response) => {
  try {
    const roleId = req.params.id;
    const result = await rolesService.deleteRoles(roleId);
    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(204).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json(error);
  }
};
