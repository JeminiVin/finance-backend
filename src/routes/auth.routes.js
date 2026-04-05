import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "Authorized user",
    user: req.user,
  });
});
router.post("/register", register);
router.post("/login", login);

export default router;