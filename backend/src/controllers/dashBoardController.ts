// src/controllers/dashboardController.ts
import type{ Request, Response } from "express";
import * as dashboardService from "../services/dashBoarsService.js";

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const stats = await dashboardService.getAdminStats();
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getStoreOwnerStats = async (req: Request, res: Response) => {
  try {
    const stats = await dashboardService.getStoreOwnerStats(req.user!.id);
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
