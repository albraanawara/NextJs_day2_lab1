import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  rating: Number,
  comment: String,
  date: String,
  reviewerName: String,
  reviewerEmail: String,
}, { _id: false });

const metaSchema = new mongoose.Schema({
  createdAt: String,
  updatedAt: String,
  barcode: String,
  qrCode: String,
}, { _id: false });

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: String,
  price: Number,
  discountPercentage: Number,
  rating: Number,
  stock: Number,
  tags: [String],
  brand: String,
  sku: String,
  weight: Number,
  dimensions: {
    width: Number,
    height: Number,
    depth: Number,
  },
  warrantyInformation: String,
  shippingInformation: String,
  availabilityStatus: String,
  reviews: [reviewSchema],
  returnPolicy: String,
  minimumOrderQuantity: Number,
  meta: metaSchema,
  images: [String],
  thumbnail: String,
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model("Product", productSchema);
