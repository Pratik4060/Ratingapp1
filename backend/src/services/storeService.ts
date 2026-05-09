// src/services/storeService.ts
import { PrismaClient } from "@prisma/client";
import { createStoreSchema } from "../validations/index.js";

import { prisma } from "../lib/prisma.js";

// Get all stores with filters
export const getAllStores = async (
  filters: any = {},
  sortBy: string = "name",
  sortOrder: string = "asc",
) => {
  const where: any = {};

  if (filters.name) {
    where.name = { contains: filters.name, mode: "insensitive" };
  }
  if (filters.address) {
    where.address = { contains: filters.address, mode: "insensitive" };
  }

  const stores = await prisma.store.findMany({
    where,
    include: {
      ratings: {
        select: {
          value: true,
          userId: true,
        },
      },
      owner: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      [sortBy]: sortOrder,
    },
  });

  // Calculate average rating for each store
  const storesWithRating = stores.map((store) => {
    const ratings = store.ratings;
    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
        : null;
    return { ...store, avgRating };
  });

  return storesWithRating;
};

// Get store by ID
export const getStoreById = async (id: number, userId?: number) => {
  const store = await prisma.store.findUnique({
    where: { id },
    include: {
      ratings: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
      owner: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  if (!store) {
    throw new Error("Store not found");
  }

  const ratings = store.ratings;
  const avgRating =
    ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
      : null;

  let userRating = null;
  if (userId) {
    const userRatingData = ratings.find((r) => r.userId === userId);
    if (userRatingData) {
      userRating = userRatingData.value;
    }
  }

  return { ...store, avgRating, userRating };
};

// Create store
export const createStore = async (storeData: any) => {
  const validated = createStoreSchema.parse(storeData);

  const existingStore = await prisma.store.findUnique({
    where: { email: validated.email },
  });

  if (existingStore) {
    throw new Error("Store with this email already exists");
  }

  if (validated.ownerId) {
    const owner = await prisma.user.findUnique({
      where: { id: validated.ownerId },
    });

    if (!owner || owner.role !== "STORE_OWNER") {
      throw new Error("Invalid store owner");
    }
  }

  const data = {
    name: validated.name,
    email: validated.email,
    address: validated.address,
    ...(validated.ownerId !== undefined ? { ownerId: validated.ownerId } : {}),
  };

  const store = await prisma.store.create({
    data,
    include: {
      owner: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  return store;
};

// Update store
export const updateStore = async (id: number, storeData: any) => {
  const store = await prisma.store.update({
    where: { id },
    data: storeData,
    include: {
      owner: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  });

  return store;
};

// Delete store
export const deleteStore = async (id: number) => {
  await prisma.store.delete({ where: { id } });
  return { message: "Store deleted successfully" };
};
