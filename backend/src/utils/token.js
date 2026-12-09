import jwt from "jsonwebtoken";

export const COOKIE_NAME = "token";

const baseOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

export const cookieOptions = {
  ...baseOptions,
  maxAge: 24 * 60 * 60 * 1000,
};

export const rememberCookieOptions = {
  ...baseOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const clearCookieOptions = baseOptions;

export function signToken(userId, rememberMe = false) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: rememberMe ? "7d" : process.env.JWT_EXPIRES_IN || "1d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
