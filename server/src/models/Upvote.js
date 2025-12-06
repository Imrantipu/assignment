import mongoose from "mongoose";

const upvoteSchema = new mongoose.Schema(
  {
    issue: { type: mongoose.Schema.Types.ObjectId, ref: "Issue", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

upvoteSchema.index({ issue: 1, user: 1 }, { unique: true });

export const Upvote = mongoose.model("Upvote", upvoteSchema);
