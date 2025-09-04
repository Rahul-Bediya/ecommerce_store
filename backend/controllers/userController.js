 import User from '../models/User.js';
 import { asyncHandler } from '../utils/asyncHandler.js';
 export const listUsers = asyncHandler(async (_req, res) => {
 const users = await User.find().select('-password');
 res.json(users);
 })

 //for users
 export const getMe = async (req, res) => {
  try {
    res.json(req.user);  // `req.user` is set by protect middleware
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};