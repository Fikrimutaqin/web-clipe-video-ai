import Link from "next/link";
import { AudioWaveform as Wave, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export function Footer() {
  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Showcase", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Legal", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-background-sidebar border-t border-white/5 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-glow">
                <Wave className="text-white w-6 h-6" />
              </div>
              <span className="font-manrope font-extrabold text-xl text-white tracking-tight">
                ClipAI
              </span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs font-medium">
              The neural curator for the modern creator. Transform long-form content into viral clips in seconds.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-10">
                {group.title}
              </h4>
              <ul className="space-y-6">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm font-bold text-neutral-500 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social */}
          <div>
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-10">
              Connect
            </h4>
            <div className="flex gap-4">
              {[Twitter, Instagram, Youtube, Mail].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">
            © 2026 ClipAI Inc. All rights reserved.
          </p>
          <div className="flex gap-10">
             <Link href="#" className="text-[10px] font-black text-neutral-600 hover:text-neutral-400 uppercase tracking-widest">Privacy</Link>
             <Link href="#" className="text-[10px] font-black text-neutral-600 hover:text-neutral-400 uppercase tracking-widest">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
