import express from "express";

import {register,login,logout,getProfile } from "../Controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", logout);

router.get("/me", authMiddleware, getProfile);

// Profile Image Upload
// router.put(
//   "/profile-image",
//   authMiddleware,
//   upload.single("image"),
//   uploadProfileImage
// );

export default router;