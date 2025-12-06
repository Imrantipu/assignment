import { Router } from "express";
import {
  assignStaff,
  boostIssue,
  createIssue,
  deleteIssue,
  getIssueById,
  getIssues,
  getLatestResolved,
  getTimeline,
  updateIssue,
  updateStatus,
} from "../controllers/issue.controller.js";
import { upvoteIssue } from "../controllers/upvote.controller.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", getIssues);
router.get("/latest/resolved", getLatestResolved);
router.get("/:id", protect, getIssueById);
router.get("/:id/timeline", protect, getTimeline);
router.post("/", protect, createIssue);
router.patch("/:id", protect, updateIssue);
router.delete("/:id", protect, deleteIssue);
router.post("/:id/assign", protect, requireRole("admin"), assignStaff);
router.post("/:id/status", protect, updateStatus);
router.post("/:id/boost", protect, boostIssue);
router.post("/:id/upvote", protect, upvoteIssue);

export default router;
