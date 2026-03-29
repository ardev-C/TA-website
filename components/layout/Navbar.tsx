"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "TEAM", href: "/team" },
  { name: "Our Car", href: "/our-car" },
  { name: "OUR GALLERY", href: "/gallery" },
  { name: "SPONSORS", href: "/sponsors" },
  { name: "BLOG", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md border-b border-primary/20">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-4">
          <Image alt="TEAM ARION Logo" width={32} height={32} src="/images/logo.jpg" className="h-8 w-8 object-contain" />
          <span className="text-xl font-black text-primary tracking-tighter font-display uppercase">
            TEAM ARION
          </span>
        </Link>
        
        <div className="flex items-baseline gap-6 md:gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-display font-bold uppercase tracking-tight transition-all duration-300 text-sm md:text-base ${
                  isActive 
                    ? "text-primary border-b-2 border-primary pb-1 shadow-[0_4px_0_0_#0BEAE0]" 
                    : "text-white/70 hover:text-white hover:border-b-2 hover:border-white/50 hover:pb-1"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
