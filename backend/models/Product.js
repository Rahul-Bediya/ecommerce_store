import mongoose from 'mongoose';
const productSchema = new mongoose.Schema(
 {
 name: { type: String, required: true, index: 'text' },
 description: { type: String, default: '', index: 'text' },
 price: { type: Number, required: true, min: 0 },
 stock: { type: Number, required: true, min: 0 },
 category: { type: String, default: 'General' },
//  image: { type: String, default: '' }
 image: {
    type: String,
    required: false,
  }
 },
 { timestamps: true }
 );
 productSchema.index({ name: 'text', description: 'text' });
 export default mongoose.model('Product', productSchema);