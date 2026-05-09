// src/services/userService.ts
import { PrismaClient } from "@prisma/client";
import { createUserSchema, updateUserSchema } from "../validations/index.js";
import bcrypt from "bcryptjs";

import { prisma } from "../lib/prisma.js";

// Get all users with filters
export const getAllUsers = async (
  filters: any = {},
  sortBy: string = "name",
  sortOrder: string = "asc",
) => {
  const where: any = {};

  if (filters.name) {
    where.name = { contains: filters.name, mode: "insensitive" };
  }
  if (filters.email) {
    where.email = { contains: filters.email, mode: "insensitive" };
  }
  if (filters.address) {
    where.address = { contains: filters.address, mode: "insensitive" };
  }
  if (filters.role) {
    where.role = filters.role;
  }

  const users = await prisma.user.findMany({
    where,
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
      store: {
        select: {
          ratings: {
            select: {
              value: true,
            },
          },
        },
      },
    },
    orderBy: {
      [sortBy]: sortOrder,
    },
  });

  // Calculate average rating for store owners
  const usersWithRating = users.map((user) => {
    if (user.role === "STORE_OWNER" && user.store) {
      const ratings = user.store.ratings;
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
          : null;
      return { ...user, rating: avgRating };
    }
    return user;
  });

  return usersWithRating;
};

// Get user by ID
export const getUserById = async (id: number) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
      store: {
        select: {
          ratings: {
            select: {
              value: true,
            },
          },
        },
      },
    },
  });

  if (user && user.role === "STORE_OWNER" && user.store) {
    const ratings = user.store.ratings;
    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
        : null;
    return { ...user, rating: avgRating };
  }

  return user;
};

// Create user (admin)
export const createUser = async (userData: any) => {
  const validated = createUserSchema.parse(userData);

  const existingUser = await prisma.user.findUnique({
    where: { email: validated.email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(validated.password, 10);

  const user = await prisma.user.create({
    data: {
      name: validated.name,
      email: validated.email,
      address: validated.address,
      password: hashedPassword,
      role: validated.role,
    },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
    },
  });

  return user;
};

export const updateUser = async (id: number, userData: any) => {
  const validated = updateUserSchema.parse(userData);
  
  const updateData: any = {};
  if (validated.name !== undefined) updateData.name = validated.name;
  if (validated.address !== undefined) updateData.address = validated.address;
  if (validated.role !== undefined) updateData.role = validated.role;
  
  const user = await prisma.user.update({
    where: { id },
    data: updateData,
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true
    }
  });
  
  return user;
};

export const deleteUser = async (id: number) => {
  await prisma.user.delete({ where: { id } });
  return { message: "User deleted successfully" };
};
