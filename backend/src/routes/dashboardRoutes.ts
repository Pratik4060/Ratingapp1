// src/routes/dashboardRoutes.ts
import { Router } from "express";
import * as dashboardController from "../controllers/dashBoardController.js";
import { authenticate, authorize } from "../middlewares/auth.js";

const router = Router();

router.get(
  "/admin",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  dashboardController.getAdminStats,
);
router.get(
  "/store-owner",
  authenticate,
  authorize("STORE_OWNER"),
  dashboardController.getStoreOwnerStats,
);

export default router;
