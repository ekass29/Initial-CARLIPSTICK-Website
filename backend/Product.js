import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: String,
  image: String,
  description: String,
});

export default mongoose.model("Product", productSchema);