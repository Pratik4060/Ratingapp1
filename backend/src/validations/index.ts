import { z } from "zod";

export const nameSchema = z
  .string()
  .min(20, "Name must be at least 20 characters")
  .max(60, "Name cannot exceed 60 characters");

export const addressSchema = z
  .string()
  .max(400, "Address cannot exceed 400 characters");

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(16, "Password cannot exceed 16 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(
    /[!@#$%^&*(),.?":{}|<>]/,
    "Password must contain at least one special character",
  );

export const emailSchema = z
  .string()
  .email("Invalid email format")
  .min(1, "Email is required");

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    address: addressSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

export const updatePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: passwordSchema,
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ["confirmNewPassword"],
  });


export const createStoreSchema = z.object({
  name: z
    .string()
    .min(3, "Store name must be at least 3 characters")
    .max(100, "Store name too long"),
  email: emailSchema,
  address: addressSchema,
  ownerId: z.number().optional(),
});

export const ratingSchema = z.object({
  value: z
    .number()
    .int()
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
  storeId: z.number(),
});

export const createUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  address: addressSchema,
  password: passwordSchema,
  role: z.enum(["SYSTEM_ADMIN", "NORMAL_USER", "STORE_OWNER"]),
});

export const updateUserSchema = z.object({
  name: nameSchema.optional(),
  address: addressSchema.optional(),
  role: z.enum(["SYSTEM_ADMIN", "NORMAL_USER", "STORE_OWNER"]).optional(),
});
