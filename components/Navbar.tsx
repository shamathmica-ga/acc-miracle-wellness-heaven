"use client";

import a from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <a href="/" className="text-2xl font-bold text-green-700">
          ACC Miracle Wellness Heaven
        </a>

        <nav className="hidden md:flex gap-8 font-medium">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/programs">Programs</a>
          <a href="/gallery">Gallery</a>
          <a href="/events">Events</a>
          <a href="/contact">Contact</a>
        </nav>

        <button className="bg-green-600 hover:bg-green-700 transition text-white px-5 py-2 rounded-full">
          Join Now
        </button>

        <button className="md:hidden">
          <Menu size={28} />
        </button>

      </div>
    </header>
  );
}