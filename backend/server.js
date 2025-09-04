import express from "express";
// import mongoose from "mongoose";
 import { connectDB } from './config/db.js';

import cors from "cors";
import dotenv from "dotenv";

import morgan from 'morgan';

import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { notFound, errorHandler } from './middleware/error.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());



app.use(cors({
  origin: process.env.CLIENT_URL?.split(',') || '*', credentials:
    true
}));
app.use(express.json());
app.use(morgan('dev'));
app.get('/', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth/users', userRoutes);
app.use(notFound);
app.use(errorHandler);

// MongoDB connection
// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
//   tls: true,               // enable TLS
//   tlsAllowInvalidCertificates: true, // only for local dev (remove in production)
// })
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch(err => console.error("❌ MongoDB connection error:", err));
 connectDB()

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
