"use client";

import Link from "next/link";
import { Button } from "../ui/Button";
import { AudioWaveform as Wave, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "How it works", href: "#how-it-works" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-glow">
            <Wave className="text-white w-6 h-6" />
          </div>
          <span className="font-manrope font-extrabold text-xl text-white tracking-tight">
            ClipAI
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-neutral-400 hover:text-white transition-all hover:scale-105"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/login"
            className="text-sm font-bold text-neutral-400 hover:text-white transition-colors"
          >
            Login
          </Link>
          <Button className="bg-gradient-ai border-none px-8 h-11 rounded-xl font-black text-xs uppercase tracking-widest shadow-glow hover:scale-105 transition-all">
            Start Free
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 top-20 bg-background z-40 md:hidden transition-all duration-300",
        isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
      )}>
        <nav className="flex flex-col items-center justify-center h-full gap-8 p-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-black text-white uppercase tracking-[0.2em]"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col w-full gap-4 pt-10 border-t border-white/5">
             <Button variant="outline" className="h-16 rounded-2xl border-white/10 text-white font-black uppercase text-xs tracking-widest">Login</Button>
             <Button className="h-16 rounded-2xl bg-gradient-ai border-none text-white font-black uppercase text-xs tracking-widest">Start Free</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
