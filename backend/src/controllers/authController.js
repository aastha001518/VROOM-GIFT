import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  rememberCookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import { createUser, findByEmail } from "../model/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function register(req, res) {
  const uploadedPath = req.file ? `avatars/${req.file.filename}` : null;

  try {
    const error = validateRegister(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    if (!uploadedPath) {
      throw new AppError("Profile picture is required", 400);
    }

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();

    const existing = await findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await createUser(name, email, passwordHash, uploadedPath);
    const token = signToken(user.id);

    res.cookie(COOKIE_NAME, token, cookieOptions);
    res.status(201).json({
      message: "Registered successfully",
      user,
      token,
    });
  } catch (err) {
    await removeUpload(uploadedPath);
    throw err;
  }
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const rememberMe = Boolean(req.body.rememberMe);

  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id, rememberMe);
  res.cookie(
    COOKIE_NAME,
    token,
    rememberMe ? rememberCookieOptions : cookieOptions
  );

  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      membership_tier: user.membership_tier,
      avatar_path: user.avatar_path,
      created_at: user.created_at,
    },
    token,
  });
}

export function me(req, res) {
  res.json({ user: req.user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}
