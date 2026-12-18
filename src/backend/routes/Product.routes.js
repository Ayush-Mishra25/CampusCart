
import express from "express";

import {
  createProduct,
  getAllProducts,
  deleteProduct
} from "../controllers/Product.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

// Public route - Anyone can view products
router.get("/", getAllProducts);

// Protected route - Login required to upload products
router.post(
  "/",
  verifyJWT,
  upload.array("images", 4),
  createProduct
);

// Protected route - Seller can delete their own product
router.delete("/:id", verifyJWT, deleteProduct);

export default router;
