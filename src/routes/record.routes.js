import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";

import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from "../controllers/record.controller.js";

const router = express.Router();

// CREATE
router.post("/", authMiddleware, allowRoles("admin", "analyst"), createRecord);

// GET
router.get("/", authMiddleware, getRecords);

// UPDATE
router.put("/:id", authMiddleware, allowRoles("admin"), updateRecord);

// DELETE
router.delete("/:id", authMiddleware, allowRoles("admin"), deleteRecord);

export default router;