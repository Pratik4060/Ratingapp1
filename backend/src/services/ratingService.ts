// src/services/ratingService.ts
import { PrismaClient } from "@prisma/client";
import { ratingSchema } from "../validations/index.js";
import {prisma} from "../lib/prisma.js"

// Submit or update rating
export const submitRating = async (userId: number, ratingData: any) => {
  const validated = ratingSchema.parse(ratingData);

  const existingRating = await prisma.rating.findUnique({
    where: {
      userId_storeId: {
        userId,
        storeId: validated.storeId,
      },
    },
  });

  if (existingRating) {
    // Update existing rating
    const rating = await prisma.rating.update({
      where: { id: existingRating.id },
      data: { value: validated.value },
    });
    return { rating, updated: true };
  } else {
    // Create new rating
    const rating = await prisma.rating.create({
      data: {
        userId,
        storeId: validated.storeId,
        value: validated.value,
      },
    });
    return { rating, updated: false };
  }
};

// Get user's rating for a store
export const getUserRating = async (userId: number, storeId: number) => {
  const rating = await prisma.rating.findUnique({
    where: {
      userId_storeId: {
        userId,
        storeId,
      },
    },
  });

  return rating;
};

// Get all ratings for a store with user details
export const getStoreRatingsWithUsers = async (storeId: number) => {
  const ratings = await prisma.rating.findMany({
    where: { storeId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return ratings;
};
