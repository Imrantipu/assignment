import mongoose from "mongoose";
import { Issue } from "../models/Issue.js";
import { Upvote } from "../models/Upvote.js";
import { TimelineEntry } from "../models/TimelineEntry.js";
import { PaymentLog } from "../models/PaymentLog.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { addTimelineEntry } from "../utils/timeline.js";
import { createIssueSchema, updateIssueSchema, statusUpdateSchema, assignSchema } from "../validators/issue.js";
import { User } from "../models/User.js";

const statusOrder = {
  pending: 1,
  "in-progress": 2,
  resolved: 3,
  closed: 4,
};

export const getIssues = asyncHandler(async (req, res) => {
  const { category, status, priority, search, limit, page = 1, createdBy, assignedTo } = req.query;
  const query = {};
  if (category) query.category = category;
  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (createdBy) query.createdBy = createdBy;
  if (assignedTo) query.assignedTo = assignedTo;

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { category: { $regex: search, $options: "i" } },
    ];
  }

  const perPage = Number(limit) || 20;
  const skip = (Number(page) - 1) * perPage;

  const issues = await Issue.find(query)
    .populate("createdBy", "name photo role premium")
    .populate("assignedTo", "name photo role")
    .sort({ priority: 1, createdAt: -1 })
    .skip(skip)
    .limit(perPage);

  res.json({ success: true, data: issues });
});

export const getIssueById = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id)
    .populate("createdBy", "name photo role premium")
    .populate("assignedTo", "name photo role");

  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  res.json({ success: true, data: issue });
});

export const createIssue = asyncHandler(async (req, res) => {
  const parsed = createIssueSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const issue = await Issue.create({ ...parsed.data, createdBy: req.user.id });
  await addTimelineEntry({
    issueId: issue._id,
    status: issue.status,
    message: "Issue reported by citizen",
    user: req.user,
  });
  res.status(201).json({ success: true, data: issue });
});

export const updateIssue = asyncHandler(async (req, res) => {
  const parsed = updateIssueSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  if (issue.createdBy.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }
  if (issue.status !== "pending") {
    return res.status(400).json({ success: false, message: "Only pending issues can be edited" });
  }

  Object.assign(issue, parsed.data);
  await issue.save();
  await addTimelineEntry({
    issueId: issue._id,
    status: issue.status,
    message: "Issue updated by owner",
    user: req.user,
  });

  res.json({ success: true, data: issue });
});

export const deleteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  if (issue.createdBy.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }
  await Issue.deleteOne({ _id: issue._id });
  await Upvote.deleteMany({ issue: issue._id });
  await TimelineEntry.deleteMany({ issue: issue._id });
  res.json({ success: true, message: "Issue deleted" });
});

export const assignStaff = asyncHandler(async (req, res) => {
  const parsed = assignSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  const staff = await User.findById(parsed.data.staffId);
  if (!staff || staff.role !== "staff") {
    return res.status(400).json({ success: false, message: "Invalid staff" });
  }
  issue.assignedTo = staff._id;
  await issue.save();
  await addTimelineEntry({
    issueId: issue._id,
    status: issue.status,
    message: `Issue assigned to staff: ${staff.name}`,
    user: req.user,
  });
  res.json({ success: true, data: issue });
});

export const updateStatus = asyncHandler(async (req, res) => {
  const parsed = statusUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });

  const isAdmin = req.user.role === "admin";
  const isAssignedStaff = req.user.role === "staff" && issue.assignedTo?.toString() === req.user.id;
  if (!isAdmin && !isAssignedStaff) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }

  issue.status = parsed.data.status;
  await issue.save();
  await addTimelineEntry({
    issueId: issue._id,
    status: issue.status,
    message: parsed.data.message,
    user: req.user,
  });
  res.json({ success: true, data: issue });
});

export const boostIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  if (issue.createdBy.toString() !== req.user.id) {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }
  if (issue.priority === "high") {
    return res.status(400).json({ success: false, message: "Issue already boosted" });
  }

  // mock payment success
  await PaymentLog.create({ issue: issue._id, user: req.user.id, amount: 100, status: "success" });
  issue.priority = "high";
  await issue.save();
  await addTimelineEntry({
    issueId: issue._id,
    status: issue.status,
    message: "Issue boosted to high priority (100tk)",
    user: req.user,
  });
  res.json({ success: true, data: issue });
});

export const getTimeline = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid id" });
  }
  const entries = await TimelineEntry.find({ issue: req.params.id })
    .populate("updatedBy.user", "name role")
    .sort({ createdAt: -1 });
  res.json({ success: true, data: entries });
});

export const getLatestResolved = asyncHandler(async (_req, res) => {
  const issues = await Issue.find({ status: "resolved" })
    .sort({ priority: 1, updatedAt: -1 })
    .limit(6);
  res.json({ success: true, data: issues });
});
