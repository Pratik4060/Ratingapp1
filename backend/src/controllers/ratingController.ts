// src/controllers/ratingController.ts
import type { Request, Response } from "express";
import * as ratingService from "../services/ratingService.js";

type StoreIdParams = {
  storeId: string;
};

export const submitRating = async (req: Request, res: Response) => {
  try {
    const result = await ratingService.submitRating(req.user!.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const getUserRating = async (
  req: Request<StoreIdParams>,
  res: Response,
) => {
  try {
    const storeId = Number.parseInt(req.params.storeId, 10);
    if (isNaN(storeId)) {
      return res.status(400).json({ error: "Invalid store ID" });
    }

    const rating = await ratingService.getUserRating(
      req.user!.id,
      storeId,
    );
    res.json(rating);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getStoreRatings = async (
  req: Request<StoreIdParams>,
  res: Response,
) => {
  try {
    const storeId = Number.parseInt(req.params.storeId, 10);
    if (isNaN(storeId)) {
      return res.status(400).json({ error: "Invalid store ID" });
    }

    const ratings = await ratingService.getStoreRatingsWithUsers(
      storeId,
    );
    res.json(ratings);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
