
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // Product name
    title: {
      type: String,
      required: true,
      trim: true
    },

    // Product category
    category: {
      type: String,
      required: true,
      enum: [
        "Textbooks & Study Materials",
        "Electronics & Tech",
        "Furniture & Decor",
        "Gaming & Entertainment",
        "Sports & Fitness",
        "Photography & Art",
        "Musical Instruments",
        "Professional & Career",
        "Health & Beauty"
      ]
    },

    // Product price
    price: {
      type: Number,
      required: true,
      min: 0
    },

    // Product description
    description: {
      type: String,
      required: true,
      trim: true
    },

    // Uploaded image URLs
    images: {
      type: [String],
      default: []
    },

    // Student who listed the product
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Product availability
    status: {
      type: String,
      enum: ["available", "sold"],
      default: "available"
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
