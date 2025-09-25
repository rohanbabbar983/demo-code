"use client";

import { useState } from "react";
import Tiptap from "../../components/Tiptap";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("article");
  const [category, setCategory] = useState("");
  const [posterImage, setPosterImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [author, setAuthor] = useState("");
  const [tagInput, setTagInput] = useState("");

  // Dummy options for dropdowns (can be fetched from API)
  const typeOptions = ["article", "news", "notice"];
  const categoryOptions = ["gst", "income tax", "compliance", "general"];
  const tagOptions = ["gst", "einvoice", "itr", "audit", "compliance"];

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPosterImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddTag = (tag) => {
    if (tag && !tags.includes(tag)) {
      setTags((prev) => [...prev, tag]);
    }
    setTagInput("");
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      type,
      title,
      category,
      excerpt,
      content,
      tags,
      author,
      image: posterImage ? posterImage.name : null, // we’ll upload later
    };

    console.log("Submitting Post:", newPost);
    // TODO: send newPost + posterImage to backend
  };

  console.log(content);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Create New Post</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white p-6 shadow rounded-xl"
      >
        {/* Title */}
        <div>
          <label className="block font-medium mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Type */}
        <div>
          <label className="block font-medium mb-2">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            {typeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select Category --</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Poster Image Upload */}
        <div>
          <label className="block font-medium mb-2">Poster Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded-lg p-4 cursor-pointer"
          />
          {previewUrl && (
            <div className="mt-3">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-64 h-40 object-cover rounded-lg shadow"
              />
            </div>
          )}
        </div>

        {/* Excerpt */}
        <div>
          <label className="block font-medium mb-2">
            Excerpt (short description)
          </label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            rows={2}
            maxLength={200}
            placeholder="Write a short summary (max 2 lines)..."
          />
        </div>

        {/* Main Content */}
        <div>
          {/* Main Content */}
          <label className="block font-medium mb-2">Content</label>
          <div className="min-h-screen border rounded bg-white">
            <SimpleEditor onChange={setContent} />
          </div>
        </div>

        {/* Tags with Suggestions */}
        <div>
          <label className="block font-medium mb-2">Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddTag(tagInput.trim());
              }
            }}
            placeholder="Type a tag and press Enter..."
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
          {/* Suggestions */}
          {tagInput && (
            <div className="mt-2 border rounded-lg bg-white shadow">
              {tagOptions
                .filter(
                  (tag) =>
                    tag.toLowerCase().includes(tagInput.toLowerCase()) &&
                    !tags.includes(tag)
                )
                .map((tag) => (
                  <div
                    key={tag}
                    onClick={() => handleAddTag(tag)}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {tag}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Author */}
        <div>
          <label className="block font-medium mb-2">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Save Draft
        </button>
      </form>
    </div>
  );
}
