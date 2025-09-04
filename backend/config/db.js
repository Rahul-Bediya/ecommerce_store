
// import mongoose from "mongoose";
// import dotenv from "dotenv";


//    export const connectDB = async () => {
//  const uri = process.env.MONGO_URI;
//  if (!uri) throw new Error('MONGO_URI not set');
//  await mongoose.connect(uri, { dbName: 'kredo' });
//  console.log('✅ MongoDB connected');
//  };

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO_URI not set");

    await mongoose.connect(uri, {
      dbName: "kredo",
      // these help with Node 22 + Atlas/local mismatch
      ssl: uri.startsWith("mongodb+srv://") ? true : false, 
      retryWrites: true,
    });

    console.log("✅ MongoDB connected:", mongoose.connection.host);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};
