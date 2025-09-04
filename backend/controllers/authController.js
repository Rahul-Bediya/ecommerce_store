import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn:
        '7d'
});
export const validateSignup = [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
];
export const validateLogin = [
    body('email').isEmail(),
    body('password').notEmpty()
];
export const signup = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({
        errors:
            errors.array()
    });
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already in use' });
    const user = await User.create({ name, email, password });
    const token = signToken(user._id);
    res.status(201).json({
        user: { id: user._id, name, email, role: user.role },
        token
    });
});
export const login = asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({
        errors:
            errors.array()
    });
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = signToken(user._id);
    res.json({
        user: { id: user._id, name: user.name, email, role: user.role },

        token
    });
})