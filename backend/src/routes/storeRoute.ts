import { Router } from "express";
import * as storeController from "../controllers/storeController.js";
import { authenticate, authorize } from "../middlewares/auth.js";

const router = Router();

router.get("/", authenticate, storeController.getAllStores);
router.get("/:id", authenticate, storeController.getStoreById);
router.post(
  "/",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  storeController.createStore,
);
router.put(
  "/:id",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  storeController.updateStore,
);
router.delete(
  "/:id",
  authenticate,
  authorize("SYSTEM_ADMIN"),
  storeController.deleteStore,
);

export default router;
