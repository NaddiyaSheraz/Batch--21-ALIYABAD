
import express from "express";

import {
  register,
  login,
  logout,
  getProfile
} from "../Controllers/authController.js";

import {uploadProfileImage} from "../Controllers/useController.js";
import {googleLogin} from "../Controllers/googleAuthController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authMiddleware, getProfile);

// Profile image upload
router.put(
  "/profile-image",
  authMiddleware,
  upload.single("image"),
  uploadProfileImage
);
// Google Login
router.post("/google", googleLogin);

export default router;
