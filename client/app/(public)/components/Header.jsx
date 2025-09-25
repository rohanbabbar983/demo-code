"use client";
import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import PostDropdown from "./PostDropdown";

export default function Header({ postTypes }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [postDropdownOpen, setPostDropdownOpen] = useState(false);

  return (
    <header className="bg-blue-800 text-white border-b border-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* Logo + Brand */}
        <div>
          <h1 className="text-lg font-semibold">Bhargava Negotium Ltd.</h1>
          <p className="text-xs opacity-80">News · Articles · Discussions</p>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center text-base relative">
          {/* Post Dropdown */}
          <div className="relative group">
            <button
              className="flex items-center gap-1 hover:text-gray-200"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Post <ChevronDown size={14} />
            </button>
            <PostDropdown postTypes={postTypes} />
          </div>

          <Link href="/about" className="hover:text-gray-200">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-gray-200">
            Contact
          </Link>
          <Link
            href="/login"
            className="px-3 py-1 border rounded text-base bg-white hover:opacity-80 text-blue-800 font-semibold transition"
          >
            Login
          </Link>
        </nav>

        <button
          aria-label="Open navigation menu"
          aria-controls="mobile-menu"
          aria-expanded={mobileMenuOpen}
          className="p-2 border block md:hidden rounded border-white"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 md:hidden backdrop-blur-sm bg-blue-200/30 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-2/3 md:hidden bg-white text-black z-50 transform transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-4 py-6 flex justify-between items-center border-b border-gray-400">
          <h2 className="text-lg font-semibold">Quick Links</h2>
          <button onClick={() => setMobileMenuOpen(false)}>✕</button>
        </div>

        <nav
          id="mobile-menu"
          role="navigation"
          aria-label="Mobile navigation"
          className="p-4 h-[90vh] relative space-y-4"
        >
          {/* Post dropdown mobile */}
          <div>
            <button
              className="flex items-center justify-between w-full px-2 py-2 rounded hover:bg-gray-100"
              onClick={() => setPostDropdownOpen(!postDropdownOpen)}
            >
              <span>Post</span>
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  postDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {postDropdownOpen && <PostDropdown postTypes={postTypes} mobile />}
          </div>

          <Link
            href="/about"
            className="block px-2 py-2 rounded hover:bg-gray-100"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="block px-2 py-2 rounded hover:bg-gray-100"
          >
            Contact
          </Link>
          <Link
            href="/login"
            className="block px-2 py-2 rounded bg-blue-600 text-white text-center hover:bg-blue-700"
          >
            Login
          </Link>

          <div className="absolute w-full bottom-10 left-0 text-center">
            <h1 className="text-lg font-semibold">Bhagawa Negotium Ltd.</h1>
            <p className="text-xs opacity-80">News · Articles · Discussions</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
