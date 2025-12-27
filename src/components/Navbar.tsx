// src/components/Navbar.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-7xl">
        <Link href="/" className="text-2xl font-bold">
          JustiMind
        </Link>
        <nav className="flex gap-6 items-center">
          <Link href="/" className="hover:text-primary transition">Home</Link>
          <Link href="/upload" className="hover:text-primary transition">Upload</Link>
          <Link href="/about" className="hover:text-primary transition">About</Link>
        </nav>
      </div>
    </header>
  );
}