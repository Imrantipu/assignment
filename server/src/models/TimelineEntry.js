import mongoose from "mongoose";

const timelineEntrySchema = new mongoose.Schema(
  {
    issue: { type: mongoose.Schema.Types.ObjectId, ref: "Issue", required: true },
    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved", "closed"],
      required: true,
    },
    message: { type: String, required: true },
    updatedBy: {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      role: { type: String, enum: ["citizen", "admin", "staff"], required: true },
    },
  },
  { timestamps: true }
);

export const TimelineEntry = mongoose.model("TimelineEntry", timelineEntrySchema);
