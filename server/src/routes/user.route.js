import { Router } from "express";
import { listStaff, getUserProfile } from "../controllers/user.controller.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/staff", protect, requireRole("admin"), listStaff);
router.get("/:id", protect, getUserProfile);

export default router;
