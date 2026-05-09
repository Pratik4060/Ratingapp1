// src/services/dashboardService.ts
import { PrismaClient } from "@prisma/client";
import {prisma} from "../lib/prisma.js"
// Get admin dashboard statistics
export const getAdminStats = async () => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count(),
  ]);

  return {
    totalUsers,
    totalStores,
    totalRatings,
  };
};

// Get store owner dashboard statistics
export const getStoreOwnerStats = async (ownerId: number) => {
  const store = await prisma.store.findFirst({
    where: { ownerId },
    include: {
      ratings: true,
    },
  });

  if (!store) {
    return {
      hasStore: false,
      averageRating: null,
      totalRatings: 0,
      users: [],
    };
  }

  const ratings = store.ratings;
  const avgRating =
    ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
      : null;

  const usersWithRatings = await prisma.rating.findMany({
    where: { storeId: store.id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          address: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return {
    hasStore: true,
    storeId: store.id,
    storeName: store.name,
    averageRating: avgRating,
    totalRatings: ratings.length,
    users: usersWithRatings.map((r) => ({
      user: r.user,
      rating: r.value,
    })),
  };
};
