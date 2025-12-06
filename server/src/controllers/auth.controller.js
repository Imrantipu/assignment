import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken, setAuthCookie, clearAuthCookie } from "../utils/jwt.js";
import { signupSchema, loginSchema } from "../validators/auth.js";

export const signup = asyncHandler(async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const { email, password } = parsed.data;
  const exists = await User.findOne({ email });
  if (exists) {
    return res.status(400).json({ success: false, message: "Email already registered" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ ...parsed.data, password: hashed });
  const token = signToken({ id: user._id, role: user.role, name: user.name, email: user.email, premium: user.premium });
  setAuthCookie(res, token);
  res.status(201).json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email, role: user.role, premium: user.premium, photo: user.photo },
  });
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.message });
  }
  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ success: false, message: "Invalid credentials" });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ success: false, message: "Invalid credentials" });
  }
  const token = signToken({ id: user._id, role: user.role, name: user.name, email: user.email, premium: user.premium });
  setAuthCookie(res, token);
  res.json({
    success: true,
    user: { id: user._id, name: user.name, email: user.email, role: user.role, premium: user.premium, photo: user.photo },
  });
});

export const me = asyncHandler(async (req, res) => {
  // req.user set by protect middleware
  const user = await User.findById(req.user.id).select("name email role premium photo");
  if (!user) return res.status(401).json({ success: false, message: "Unauthorized" });
  res.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role, premium: user.premium, photo: user.photo } });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  res.json({ success: true, message: "Logged out" });
});
