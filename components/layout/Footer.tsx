import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0E0E0E] w-full border-t border-primary/20 z-10 relative">
      <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row justify-between items-center px-10 py-12 gap-8">
        <div className="flex items-center gap-4">
          <span className="text-primary font-black text-lg font-display tracking-tighter uppercase">TEAM ARION</span>
          <div className="h-4 w-[1px] bg-outline-variant/40"></div>
          <p className="text-white/40 font-body text-[10px] uppercase tracking-[0.1em]">© 2024 ARION ENGINEERING LAB. ALL RIGHTS RESERVED.</p>
        </div>
        
        <div className="flex gap-10 items-center">
          <Link className="font-body text-[10px] uppercase tracking-[0.1em] text-white/40 hover:text-primary transition-colors duration-200" href="#">PRIVACY POLICY</Link>
          <Link className="font-body text-[10px] uppercase tracking-[0.1em] text-white/40 hover:text-primary transition-colors duration-200" href="/brochure">TECHNICAL DOCS</Link>
          <Link className="font-body text-[10px] uppercase tracking-[0.1em] text-white/40 hover:text-primary transition-colors duration-200" href="/sponsors">SPONSORSHIP</Link>
        </div>
        
        <div className="flex gap-4">
          <a className="w-8 h-8 flex items-center justify-center border border-outline-variant/20 rounded-full hover:border-primary transition-all group" href="#">
            <span className="material-symbols-outlined text-sm text-white/40 group-hover:text-primary">share</span>
          </a>
          <a className="w-8 h-8 flex items-center justify-center border border-outline-variant/20 rounded-full hover:border-primary transition-all group" href="#">
            <span className="material-symbols-outlined text-sm text-white/40 group-hover:text-primary">public</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
