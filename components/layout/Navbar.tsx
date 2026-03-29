"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { name: "TEAM", href: "/team" },
  { name: "Our Car", href: "/our-car" },
  { name: "OUR GALLERY", href: "/gallery" },
  { name: "SPONSORS", href: "/sponsors" },
  { name: "BLOG", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#131313]/90 backdrop-blur-md border-b border-primary/20 flex justify-between items-center px-6 py-4 max-w-[1920px] mx-auto left-0 right-0">
      <Link href="/" className="flex items-center gap-4">
  <Image alt="TEAM ARION Logo" width={32} height={32} src="/images/logo.jpg" className="h-8 w-8 object-contain" />
  <span className="text-xl font-black text-primary tracking-tighter font-display uppercase">
    TEAM ARION
  </span>
</Link>
      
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
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="material-symbols-outlined text-white/70 cursor-pointer hover:text-primary transition-colors focus:outline-none"
        >
          menu
        </button>
      </div>
    </nav>

    {/* Side Drawer Overlay */}
    <div 
      className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
        isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={() => setIsDrawerOpen(false)}
      />
      
      {/* Side Drawer Panel */}
      <div 
        className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#131313]/80 backdrop-blur-xl border-l border-white/10 p-8 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button 
          className="self-end material-symbols-outlined text-white/50 hover:text-primary transition-colors mb-12 text-3xl focus:outline-none" 
          onClick={() => setIsDrawerOpen(false)}
        >
          close
        </button>
        
        <div className="flex flex-col gap-8 text-2xl font-display font-medium tracking-tighter uppercase">
          <Link href="/brochure" className="text-white hover:text-primary transition-colors flex items-center gap-4 group" onClick={() => setIsDrawerOpen(false)}>
            <span className="w-0 h-[2px] bg-primary group-hover:w-8 transition-all duration-300"></span>
            Brochure
          </Link>
          <Link href="/our-journey" className="text-white hover:text-primary transition-colors flex items-center gap-4 group" onClick={() => setIsDrawerOpen(false)}>
            <span className="w-0 h-[2px] bg-primary group-hover:w-8 transition-all duration-300"></span>
            Our Journey
          </Link>
          <Link href="/contact" className="text-white hover:text-primary transition-colors flex items-center gap-4 group" onClick={() => setIsDrawerOpen(false)}>
            <span className="w-0 h-[2px] bg-primary group-hover:w-8 transition-all duration-300"></span>
            Contact Us
          </Link>
        </div>
        
        <div className="mt-auto border-t border-white/10 pt-8">
          <p className="text-white/40 text-[10px] mb-6 uppercase tracking-[0.2em] font-body">Connect With Us</p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-on-primary-container hover:border-primary transition-all group">
              <span className="material-symbols-outlined text-sm group-hover:scale-110 transition-transform">public</span>
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-on-primary-container hover:border-primary transition-all group">
              <span className="material-symbols-outlined text-sm group-hover:scale-110 transition-transform">share</span>
            </a>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
