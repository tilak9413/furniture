import mongoose, { Schema, Document, Model } from 'mongoose';


// 2. Define Mongoose Schema
const ProductSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    productType: { type: String, default: 'Simple Product' },
    regularPrice: { type: Number, required: true },
    discountPrice: { type: Number },
    description: { type: String },
    category: { type: String, required: true },
    tags: { type: String },
    sku: { type: String, required: true, unique: true }, // SKU should be unique
    stockQuantity: { type: Number, default: 0 },
    manageStock: { type: Boolean, default: true },
    image: { type: String }, // Storing the image name/URL as string
    createdBy: { type: String, required: true }
  },
  { 
    timestamps: true // Automatically adds createdAt and updatedAt
  }
);

// 3. Export Model
// Prevents "OverwriteModelError" in Next.js development mode
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

export default Product;