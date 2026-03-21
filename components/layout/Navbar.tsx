"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "HOME", href: "/" },
  { name: "TEAM", href: "/team" },
  { name: "SPONSORS", href: "/sponsors" },
  { name: "BLOG", href: "/blog" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md border-b border-primary/20 flex justify-between items-center px-6 py-4 max-w-[1920px] mx-auto left-0 right-0">
      <div className="flex items-center gap-4">
        <Image alt="TEAM ARION Logo" width={32} height={32} src="/images/logo.png" className="h-8 w-8 object-contain" />
        <span className="text-xl font-black text-primary tracking-tighter font-display uppercase">TEAM ARION</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`font-display font-bold uppercase tracking-tight transition-all duration-300 ${
                isActive 
                  ? "text-primary border-b border-primary pb-1" 
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
      
      <div className="flex items-center gap-6">
        <button className="hidden lg:block bg-primary text-on-primary-container font-display font-bold px-6 py-2 tracking-tight hover:brightness-110 active:scale-95 transition-all">
          JOIN US
        </button>
        <span className="material-symbols-outlined text-white/70 cursor-pointer hover:text-primary transition-colors">menu</span>
      </div>
    </nav>
  );
}
