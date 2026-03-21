import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-display font-bold text-xl text-text-high tracking-wider">TEAM ARION</h2>
          <p className="text-text-muted text-sm">Engineering the Apex. Electric Racing.</p>
        </div>
        <div className="flex gap-6 text-sm">
          <Link href="/contact" className="text-text-muted hover:text-primary transition-colors">Contact Us</Link>
          <Link href="/sponsors" className="text-text-muted hover:text-primary transition-colors">Sponsorship</Link>
        </div>
      </div>
    </footer>
  );
}
