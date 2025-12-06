import { TimelineEntry } from "../models/TimelineEntry.js";

export const addTimelineEntry = async ({ issueId, status, message, user }) => {
  if (!issueId || !status || !message || !user) return;
  await TimelineEntry.create({
    issue: issueId,
    status,
    message,
    updatedBy: { user: user.id, role: user.role },
  });
};
