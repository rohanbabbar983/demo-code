import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    type: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PostType",
      required: true,
    },

    title: { type: String, required: true },
    excerpt: { type: String },

    // 👉 store both JSON + HTML
    content: {
      html: { type: String }, // for frontend rendering
      json: { type: Object }, // for editor rehydration
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    author: { type: String, required: true },

    date: { type: Date, default: Date.now },

    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],

    image: { type: String }, // Cloudinary URL
  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);
