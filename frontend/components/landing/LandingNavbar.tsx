import Link from "next/link";
import { Button } from "../ui/Button";
import { AudioWaveform as Wave } from "lucide-react";

export function LandingNavbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background-base/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-glow">
            <Wave className="text-white w-6 h-6" />
          </div>
          <span className="font-manrope font-extrabold text-xl text-white tracking-tight">
            ClipAI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Blog", "Company"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-bold text-neutral-400 hover:text-white transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-8">
          <Link
            href="/login"
            className="text-sm font-bold text-neutral-400 hover:text-white transition-colors"
          >
            Join now
          </Link>
          <Button size="sm" className="hidden sm:flex bg-gradient-primary border-transparent px-6 shadow-glow">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
