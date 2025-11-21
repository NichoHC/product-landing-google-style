"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="w-full py-6 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-googleBlue to-googleGreen text-white font-bold">N</div>
          <div>
            <h3 className="text-lg font-semibold">NeuroTech</h3>
            <p className="text-xs text-gray-500">Product Landing</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-gray-600">
          <a href="#features" className="hover:text-gray-900">Features</a>
          <a href="#showcase" className="hover:text-gray-900">Showcase</a>
          <a href="#pricing" className="hover:text-gray-900">Pricing</a>
          <button className="px-4 py-2 rounded-full border text-sm">Sign in</button>
          <ThemeToggle />
        </nav>

        {/* mobile actions */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
