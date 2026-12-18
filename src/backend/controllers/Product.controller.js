
import Product from "../models/Product.model.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// CREATE A NEW PRODUCT
export const createProduct = async (req, res) => {
  try {
    const { title, category, price, description } = req.body;

    // Validate required fields
    if (!title || !category || price === undefined || !description) {
      return res.status(400).json({
        message: "All required fields must be provided"
      });
    }

    // Validate price
    if (Number.isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({
        message: "Please provide a valid price"
      });
    }

    // Upload images to Cloudinary
    let imageUrls = [];

    if (req.files && req.files.length > 0) {
      imageUrls = await Promise.all(
        req.files.map((file) =>
          uploadToCloudinary(file.buffer)
        )
      );
    }

    // Save product in MongoDB
    const product = await Product.create({
      title,
      category,
      price: Number(price),
      description,
      images: imageUrls,
      seller: req.user._id
    });

    return res.status(201).json({
      message: "Product created successfully",
      product
    });

  } catch (error) {
    console.error("Create Product Error:", error);

    return res.status(500).json({
      message: "Failed to create product",
      error: error.message
    });
  }
};


// GET ALL AVAILABLE PRODUCTS
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "available" })
      .populate("seller", "username")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Products fetched successfully",
      count: products.length,
      products
    });

  } catch (error) {
    console.error("Get Products Error:", error);

    return res.status(500).json({
      message: "Failed to fetch products",
      error: error.message
    });
  }
};


 
// GET PRODUCTS POSTED BY LOGGED-IN USER
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({
      seller: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "My products fetched successfully",
      count: products.length,
      products
    });

  } catch (error) {
    console.error("Get My Products Error:", error);

    return res.status(500).json({
      message: "Failed to fetch your products",
      error: error.message
    });
  }
};
 
// DELETE A PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Find product
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    // Check whether the logged-in user owns this product
    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this product"
      });
    }

    // Delete product from MongoDB
    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    console.error("Delete Product Error:", error);

    return res.status(500).json({
      message: "Failed to delete product",
      error: error.message
    });
  }
};
