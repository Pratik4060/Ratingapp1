import type { Request, Response } from "express";
import * as storeService from "../services/storeService.js";

type StoreListQuery = {
  name?: string;
  address?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

type StoreIdParams = {
  id: string;
};

export const getAllStores = async (
  req: Request<Record<string, never>, unknown, unknown, StoreListQuery>,
  res: Response,
) => {
  try {
    const {
      name,
      address,
      sortBy = "name",
      sortOrder = "asc",
    } = req.query;

    const stores = await storeService.getAllStores(
      { name, address },
      sortBy,
      sortOrder,
    );

    res.json(stores);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getStoreById = async (
  req: Request<StoreIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid store ID" });
    }

    const store = await storeService.getStoreById(id, req.user?.id);
    res.json(store);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createStore = async (req: Request, res: Response) => {
  try {
    const store = await storeService.createStore(req.body);
    res.status(201).json(store);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateStore = async (
  req: Request<StoreIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid store ID" });
    }

    const store = await storeService.updateStore(id, req.body);
    res.json(store);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteStore = async (
  req: Request<StoreIdParams>,
  res: Response,
) => {
  try {
    const id = Number.parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid store ID" });
    }

    const result = await storeService.deleteStore(id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
