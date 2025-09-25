"use client";
import { useState } from "react";
import Link from "next/link";
import { CircleCheckBig, ScanFace } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    console.log({ email, password });
  }

  return (
    <div className="bg-white md:bg-blue-800" >
      <div className="container mx-auto py-8 gap-16 flex flex-col md:flex-row">
        {/* Left Greeting Section - hidden on small screens */}
        <div className="hidden md:flex flex-1 flex-col justify-center text-white">
          <div className="max-w-lg mx-auto space-y-6">
            <h1 className="text-3xl md:text-5xl flex items-center gap-4 font-bold mb-6">
              Welcome Back <ScanFace size={60}/>
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              We’re glad to see you again!  
              Access your account to stay updated with the latest{" "}
              <strong>news, articles, and resources</strong>.
            </p>
            <p className="text-base md:text-lg opacity-80">
              India's largest network for Finance Professionals.
            </p>
            <ul className="mt-8 space-y-3 text-sm md:text-base">
              <li className="flex items-center gap-2"><CircleCheckBig size={20} /> Stay informed anytime</li>
              <li className="flex items-center gap-2"><CircleCheckBig  size={20}/> Engage with experts</li>
              <li className="flex items-center gap-2"><CircleCheckBig  size={20}/> Manage your profile easily</li>
            </ul>
          </div>
        </div>

        {/* Right Login Section */}
        <div className="flex-1 flex items-center justify-center md:py-12">
          <div className="w-full bg-white md:shadow-xl md:border md:rounded-xl md:p-10">
            <h2 className="text-lg md:text-2xl font-bold md:text-center text-gray-800 mb-2">
              Login to Your Account
            </h2>
            <p className="md:text-center text-sm border-b-[0.2rem] md:border-none pb-4 md:pb-0 text-gray-600 mb-8">
              Secure access to your dashboard and updates.
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="••••••••"
                />
              </div>

              {/* Forgot only */}
              <div className="flex justify-end text-sm">
                <Link
                  href="/forgot-password"
                  className="text-blue-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
              >
                Login
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-8">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="px-3 text-sm text-gray-500">OR</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>

            {/* Sign Up CTA */}
            <p className="text-center text-sm text-gray-700">
              Don’t have an account?{" "}
              <Link
                href="/register"
                className="text-blue-700 font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
