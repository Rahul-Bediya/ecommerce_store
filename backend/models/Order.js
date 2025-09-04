import mongoose from 'mongoose';
const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId, ref: 'Product', required:
                true
        },
        quantity: { type: Number, required: true, min: 1 }
    },
    { _id: false }
);
const orderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        items: [orderItemSchema],
        totalAmount: { type: Number, required: true, min: 0 },
        address: { type: String, required: true },
        status: {
            type: String, enum: ['Pending', 'Shipped', 'Delivered'], default:'Pending'
        }
    },
    { timestamps: true }
);
export default mongoose.model('Order', orderSchema);