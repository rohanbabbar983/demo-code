"use client";

import AdminSidebar from "./components/AdminSidebar";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex relative">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-4 py-14 overflow-y-auto relative">
        {/* Exit Button */}
        <div className="absolute top-4 right-4">
          <Link
            href="/"
            className="flex items-center gap-2  text-blue-800 font-bold px-4 py-2 rounded-lg shadow transition"
          >
            <LogOut className="w-4 h-4" />
            Exit
          </Link>
        </div>

        {children}
      </main>
    </div>
  );
}
