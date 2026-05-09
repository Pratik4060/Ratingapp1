// src/routes/userRoutes.ts
import { Router } from "express";
import * as userController from "../controllers/userController.js";
import { authenticate, authorize } from "../middlewares/auth.js";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  userController.getAllUsers,
);
router.get(
  "/:id",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  userController.getUserById,
);
router.post(
  "/",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  userController.createUser,
);
router.put(
  "/:id",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  userController.updateUser,
);
router.delete(
  "/:id",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  userController.deleteUser,
);

export default router;
