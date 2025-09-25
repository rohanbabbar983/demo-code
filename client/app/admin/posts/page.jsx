"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PostListPage() {
  const [search, setSearch] = useState("");
  const pathname = usePathname();

  // Dummy posts data
  const posts = [
    {
      id: 1,
      title: "Understanding GST Filing",
      type: "Article",
      tags: ["GST", "Tax"],
      status: "Published",
      createdAt: "2025-09-10",
    },
    {
      id: 2,
      title: "Income Tax Return Deadlines",
      type: "News",
      tags: ["ITR", "Income Tax"],
      status: "Draft",
      createdAt: "2025-09-12",
    },
    {
      id: 3,
      title: "E-Invoice Compliance Update",
      type: "Notice",
      tags: ["E-Invoice", "Compliance"],
      status: "Published",
      createdAt: "2025-09-14",
    },
  ];

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold">Manage Posts</h1>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Link
            href={`${pathname}/create`}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" /> Create Post
          </Link>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <select className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500">
          <option>All Types</option>
          <option>Article</option>
          <option>News</option>
          <option>Notice</option>
        </select>
      </div>

      {/* Posts Table */}
      <div className="overflow-x-auto bg-white shadow rounded-2xl">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Tags</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Created At</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPosts.map((post, idx) => (
              <tr
                key={post.id}
                className={`border-t ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                <td className="px-6 py-4 font-medium">{post.title}</td>
                <td className="px-6 py-4">{post.type}</td>
                <td className="px-6 py-4 space-x-2">
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-full bg-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      post.status === "Published"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {post.status}
                  </span>
                </td>
                <td className="px-6 py-4">{post.createdAt}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <button className="text-blue-600 hover:text-blue-800">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
