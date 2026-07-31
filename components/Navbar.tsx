"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link href="/" className="text-2xl font-bold text-green-700">
          ACC Miracle Wellness Heaven
        </Link>

        <nav className="hidden md:flex gap-8 font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/events">Events</Link>
          <Link href="/contact">Contact</Link>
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