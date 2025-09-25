"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export default function AdminWidget() {
  return (
    <Link
      href="/admin/dashboard"
      className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition flex items-center justify-center"
      title="Go to Admin Dashboard"
    >
      <LayoutDashboard className="w-6 h-6" />
    </Link>
  );
}
