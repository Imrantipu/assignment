import { Router } from "express";
import authRoutes from "./auth.route.js";
import issueRoutes from "./issue.route.js";
import userRoutes from "./user.route.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/issues", issueRoutes);
router.use("/users", userRoutes);

export default router;
