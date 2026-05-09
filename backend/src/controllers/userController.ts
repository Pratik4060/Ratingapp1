// src/controllers/userController.ts
import type { Request, Response } from "express";
import * as userService from "../services/userService.js";

type UserListQuery = {
  name?: string;
  email?: string;
  address?: string;
  role?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

type UserIdParams = {
  id: string;
};

export const getAllUsers = async (
  req: Request<Record<string, never>, unknown, unknown, UserListQuery>,
  res: Response,
) => {
  try {
    const {
      name,
      email,
      address,
      role,
      sortBy = "name",
      sortOrder = "asc",
    } = req.query;
    const filters = { name, email, address, role };

    const users = await userService.getAllUsers(
      filters,
      sortBy,
      sortOrder,
    );
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserById = async (
  req: Request<UserIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateUser = async (
  req: Request<UserIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await userService.updateUser(id, req.body);
    res.json(user);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteUser = async (
  req: Request<UserIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const result = await userService.deleteUser(id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
