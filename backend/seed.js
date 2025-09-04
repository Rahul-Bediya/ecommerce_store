import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
(async () => {
    try {
        await connectDB();
        // Admin user
        const adminEmail = 'admin@kredo.dev';
        const exists = await User.findOne({ email: adminEmail });
        if (!exists) {
            await User.create({
                name: 'Admin', email: adminEmail, password:
                    'admin123', role: 'admin'
            });
            console.log('✅ Admin created: admin@kredo.dev / admin123');
    } else {
            console.log('ℹ️ Admin already exists');
 }
 
 
        // Sample products
        const sample = [
            {
                name: 'Wireless Headphones', description: 'BT 5.3, ANC', price: 2999,
                stock: 20, category: 'Electronics'
            },
            {
                name: 'Running Shoes', description: 'Breathable mesh', price: 1999,
                stock: 30, category: 'Footwear'
            },
            {
                name: 'Coffee Mug', description: 'Ceramic 350ml', price: 299, stock:
                    100, category: 'Home'
            }
        ];
        const count = await Product.countDocuments();
        if (count === 0) {
            await Product.insertMany(sample);
            console.log('✅ Sample products inserted')
 } else {
            console.log('ℹ️ Products already present')
 }
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
})();