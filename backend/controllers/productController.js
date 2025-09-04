

import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import cloudinary from "../config/cloudinaryConfig.js";

// 📌 List products with search, filter, pagination
export const listProducts = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 12,
    q = "",
    min = 0,
    max = Number.MAX_SAFE_INTEGER,
    category,
  } = req.query;

  const filter = {
    price: { $gte: Number(min), $lte: Number(max) },
  };

  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  res.json({
    items,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
  });
});

// 📌 Get single product
export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// 📌 Create product
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category } = req.body;

  if (!name || price == null || stock == null) {
    return res
      .status(400)
      .json({ message: "Name, price, and stock are required" });
  }

  let imageUrl = "";

  // ✅ Upload to Cloudinary if file present
  if (req.file) {
    try {
      imageUrl = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "products" },
          (err, result) => {
            if (err) reject(err);
            else resolve(result.secure_url);
          }
        );
        stream.end(req.file.buffer);
      });
    } catch (err) {
      console.error("❌ Cloudinary Upload Error:", err);
      return res.status(500).json({ message: "Image upload failed" });
    }
  }

  // ✅ Save product in DB
  const product = await Product.create({
    name,
    description,
    price: Number(price),
    stock: Number(stock),
    category: category || "General",
    image: imageUrl,
  });

  res.status(201).json(product);
});

// 📌 Update product
export const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category } = req.body;
  let updateFields = {};

  if (name) updateFields.name = name;
  if (description) updateFields.description = description;
  if (category) updateFields.category = category;
  if (price != null) updateFields.price = Number(price);
  if (stock != null) updateFields.stock = Number(stock);

  // ✅ If new image uploaded, update Cloudinary
  if (req.file) {
    try {
      const imageUrl = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "products" },
          (err, result) => {
            if (err) reject(err);
            else resolve(result.secure_url);
          }
        );
        stream.end(req.file.buffer);
      });
      updateFields.image = imageUrl;
    } catch (err) {
      console.error("❌ Cloudinary Upload Error:", err);
      return res.status(500).json({ message: "Image upload failed" });
    }
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, updateFields, {
    new: true,
  });

  if (!updated) return res.status(404).json({ message: "Product not found" });
  res.json(updated);
});

// 📌 Delete product
export const deleteProduct = asyncHandler(async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Deleted successfully" });
});
