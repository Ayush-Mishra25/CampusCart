
import express from "express";
import {
  register,
  login,
  refreshToken,
  logout
} from "../controllers/Auth.controller.js";

const router = express.Router();

// Authentication routes
router.post("/register", register);
router.post("/login", login);
router.post("/refresh-token", refreshToken);

// Logout verifies the refresh token inside the controller
router.post("/logout", logout);

export default router;
