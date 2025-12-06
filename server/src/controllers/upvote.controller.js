import { Issue } from "../models/Issue.js";
import { Upvote } from "../models/Upvote.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const upvoteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
  if (issue.createdBy.toString() === req.user.id) {
    return res.status(400).json({ success: false, message: "You cannot upvote your own issue" });
  }
  const exists = await Upvote.findOne({ issue: issue._id, user: req.user.id });
  if (exists) {
    return res.status(400).json({ success: false, message: "Already upvoted" });
  }
  await Upvote.create({ issue: issue._id, user: req.user.id });
  issue.upvoteCount += 1;
  await issue.save();
  res.json({ success: true, upvoteCount: issue.upvoteCount });
});
