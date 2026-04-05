import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";

import {
  getDashboard,
  getCategoryBreakdown,
  getMonthlyTrends,
} from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getDashboard);
router.get("/categories", authMiddleware, getCategoryBreakdown);
router.get("/trends", authMiddleware, getMonthlyTrends);

export default router;