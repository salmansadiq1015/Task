import express from "express";
import { login, getMe, logout } from "../controllers/authController";
import { protect } from "../middleware/auth";

const router = express.Router();

router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/logout", logout);

export default router;
