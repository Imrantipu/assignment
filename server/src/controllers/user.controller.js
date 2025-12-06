import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const listStaff = asyncHandler(async (_req, res) => {
  const staff = await User.find({ role: "staff" }).select("name email photo role");
  res.json({ success: true, data: staff });
});

export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("name email role photo premium");
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  res.json({ success: true, data: user });
});
