// src/routes/authRoutes.ts
import { Router } from "express";
import * as authController from "../controllers/autController.js";
import { authenticate } from "../middlewares/auth.js";

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);
router.put("/update-password", authenticate, authController.updatePassword);

export default router;
