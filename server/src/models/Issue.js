import mongoose from "mongoose";

const locationSchema = new mongoose.Schema(
  {
    address: { type: String },
    lat: { type: Number },
    lng: { type: Number },
  },
  { _id: false }
);

const issueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved", "closed"],
      default: "pending",
    },
    priority: { type: String, enum: ["normal", "high"], default: "normal" },
    location: locationSchema,
    photos: [{ type: String }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    upvoteCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

issueSchema.index({ title: "text", description: "text", category: "text" });

export const Issue = mongoose.model("Issue", issueSchema);
