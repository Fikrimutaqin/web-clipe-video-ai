import Link from "next/link";
import { AudioWaveform as Wave, Twitter, Instagram, Youtube, Mail } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "API"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Legal"],
  },
];

export function LandingFooter() {
  return (
    <footer className="bg-background-sidebar border-t border-neutral-800 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-ai flex items-center justify-center shadow-glow">
                <Wave className="text-white w-6 h-6" />
              </div>
              <span className="font-manrope font-extrabold text-xl text-white tracking-tight">
                ClipAI
              </span>
            </Link>
            <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
              The only AI curator for the modern creator. Turn long videos into viral moments in seconds.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 col-span-1 md:col-span-1 lg:col-span-2 gap-12">
            {footerLinks.map((group, index) => (
              <div key={index}>
                <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">{group.title}</h4>
                <ul className="space-y-4">
                  {group.links.map((link, lIndex) => (
                    <li key={lIndex}>
                      <Link href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-6 uppercase tracking-wider">Stay Connected</h4>
            <div className="flex items-center gap-4 mb-8">
              {[Twitter, Instagram, Youtube, Mail].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors hover:bg-neutral-700">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            © 2026 ClipAI Inc. All rights reserved. Built with neural empathy.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((text, index) => (
              <Link key={index} href="#" className="text-xs text-neutral-600 hover:text-white transition-colors">
                {text}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
