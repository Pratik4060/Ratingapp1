// src/services/authService.ts
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import {
  registerSchema,
  loginSchema,
  updatePasswordSchema,
} from "../validations/index.js";
import type { UserPayload } from "../types/index.js";
import {prisma} from "../lib/prisma.js"

// Generate token
const generateToken = (user: UserPayload) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" },
  );
};

// Register user
export const register = async (userData: any) => {
  const validated = registerSchema.parse(userData);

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
      role: "NORMAL_USER",
    },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
    },
  });

  const token = generateToken(user);

  return { user, token };
};

// Login user
export const login = async (credentials: any) => {
  const validated = loginSchema.parse(credentials);

  const user = await prisma.user.findUnique({
    where: { email: validated.email },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isValidPassword = await bcrypt.compare(
    validated.password,
    user.password,
  );

  if (!isValidPassword) {
    throw new Error("Invalid credentials");
  }

  const { password, ...userWithoutPassword } = user;
  const token = generateToken(userWithoutPassword);

  return { user: userWithoutPassword, token };
};

// Update password
export const updatePassword = async (userId: number, passwordData: any) => {
  const validated = updatePasswordSchema.parse(passwordData);

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const isValidCurrentPassword = await bcrypt.compare(
    validated.currentPassword,
    user.password,
  );

  if (!isValidCurrentPassword) {
    throw new Error("Current password is incorrect");
  }

  const hashedNewPassword = await bcrypt.hash(validated.newPassword, 10);

  await prisma.user.update({
    where: { id: userId },
    data: { password: hashedNewPassword },
  });

  return { message: "Password updated successfully" };
};
