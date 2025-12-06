import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export const signToken = (payload) => {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: "7d" });
};

export const setAuthCookie = (res, token) => {
  res.cookie(config.cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const clearAuthCookie = (res) => {
  res.clearCookie(config.cookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
};
