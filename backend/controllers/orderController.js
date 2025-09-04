



import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const placeOrder = asyncHandler(async (req, res) => {
  const { items, address } = req.body; // items: [{ product, quantity }]

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'No items' });
  }

  if (!address) {
    return res.status(400).json({ message: 'Address required' });
  }

  // Find all products involved
  const ids = items.map((i) => i.product);
  const products = await Product.find({ _id: { $in: ids } });
  const map = new Map(products.map((p) => [p._id.toString(), p]));

  let total = 0;

  // Validate stock and calculate total
  for (const it of items) {
    const p = map.get(it.product);
    if (!p) {
      return res.status(400).json({ message: `Product ${it.product} not found` });
    }
    if (p.stock < it.quantity) {
      return res.status(400).json({ message: `Insufficient stock for ${p.name}` });
    }
    total += p.price * it.quantity;
  }

  const session = await mongoose.startSession();
  let order;

  try {
    await session.withTransaction(async () => {
      // Deduct stock
      for (const it of items) {
        await Product.updateOne(
          { _id: it.product },
          { $inc: { stock: -it.quantity } }, // ✅ reduce stock
          { session }
        );
      }

      // Create order inside transaction
      order = await Order.create(
        [
          {
            user: req.user._id,
            items,
            totalAmount: total,
            address
          }
        ],
        { session }
      );
    });

    res.status(201).json(order[0]); // because create() with array returns [doc]
  } catch (err) {
    console.error("Order placement failed:", err);
    res.status(500).json({ message: "Order placement failed" });
  } finally {
    session.endSession();
  }
});

// ✅ other controllers stay the same
export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate('items.product');
  res.json(orders);
});

export const allOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .populate('user', 'name email')
    .populate('items.product');
  res.json(orders);
});

export const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // Pending | Shipped | Delivered
  const updated = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!updated) return res.status(404).json({ message: 'Order not found' });
  res.json(updated);
});
