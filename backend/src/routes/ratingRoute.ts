// src/routes/ratingRoutes.ts
import { Router } from "express";
import * as ratingController from "../controllers/ratingController.js";
import { authenticate } from "../middlewares/auth.js";

const router = Router();

router.post("/", authenticate, ratingController.submitRating);
router.get("/user/:storeId", authenticate, ratingController.getUserRating);
router.get("/store/:storeId", authenticate, ratingController.getStoreRatings);

export default router;
