import mongoose from "mongoose";

const postTypeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
}, { timestamps: true });

export default mongoose.model("PostType", postTypeSchema);
