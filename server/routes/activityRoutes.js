import express from "express";
import {
  getActivities,
  clearActivities,
} from "../controllers/activityController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getActivities);

router.delete("/", clearActivities);

export default router;