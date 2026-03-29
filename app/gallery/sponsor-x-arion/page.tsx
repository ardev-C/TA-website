import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sponsor X Arion | TEAM ARION',
  description: 'Our Partnership',
};

export default function SponsorXArionPage() {
  return (
    <div className="bg-[#0d1514] text-[#dce4e2] font-body selection:bg-[#0beae0] selection:text-[#006560] min-h-screen">
      <main className="pt-24 pb-24 relative">
        <div 
          className="fixed inset-0 z-10 pointer-events-none opacity-[0.03]" 
          style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuAn4z6KueXSBbfyPmlCvEp9lcpYSw8aMaXz27bGIEmgp-mzmZjJcfy3f0jmdnazaYUB3EVHjxEenFiE6M_FiR3SHCic762H8ozsACnfc5FY3t2ifZ42oy1nw83TRdemTrIB23nJ3NKOn7AylFOdfi0IEsKw4R8Kb4pTskQqIB-lqQsxIolSY32IjPGy-pztOiUEk4Jr6J3VPlj6FJ8-PJkRfL958ouYCm7IFDlXtcebupL94hgrs4j7bLr1e7-UzhoXmAV6IlBc-ZqG)' }}
        />
        
        {/* Cinematic Hero */}
        <section className="relative w-full h-[870px] overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <img 
              alt="Sponsors background" 
              className="w-full h-full object-cover opacity-60" 
              src="/images/spons2.webp"
            />
            <div 
              className="absolute inset-0 pointer-events-none" 
              style={{ background: 'radial-gradient(circle, transparent 40%, rgba(0, 0, 0, 0.8) 100%)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1514] via-transparent to-transparent"></div>
          </div>
          
          {/* HUD Elements */}
          <div className="absolute top-12 left-12 border-l border-[#0beae0]/40 pl-4 py-2">
            <div className="flex items-center gap-2 text-[#0beae0] font-label text-[10px] tracking-[0.2em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#0beae0] animate-pulse"></span>
              Platinum Tier Display
            </div>
            <div className="mt-2 font-display font-bold text-xl tracking-tight">BRAND // SYNERGY</div>
            <div className="text-zinc-500 font-label text-[10px] uppercase mt-1">Status: SECURED</div>
          </div>
          
          <div className="absolute bottom-24 left-12 right-12 flex flex-col items-start z-10">
            <h1 className="font-display font-black text-6xl md:text-9xl tracking-tighter leading-none mb-6 uppercase">
              SPONSOR X <span className="text-[#0beae0] italic block">ARION</span>
            </h1>
            
            <div className="flex items-center gap-12 w-full border-t border-[#3b4a48]/30 pt-8">
              <button className="group flex items-center gap-4 hover:opacity-80 transition-opacity">
                <div className="w-16 h-16 rounded-full border border-[#0beae0] flex items-center justify-center bg-[#0beae0]/10">
                  <span className="material-symbols-outlined text-[#0beae0] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
                </div>
                <div className="text-left">
                  <div className="font-display font-bold uppercase tracking-widest text-lg">PARTNERSHIP DECK</div>
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest">TYPE: PLATINUM // ENGAGEMENT</div>
                </div>
              </button>
              
              <div className="hidden lg:flex flex-1 justify-end gap-16">
                <div className="text-right">
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest mb-1">PARTNERS SECURED</div>
                  <div className="font-display font-bold text-3xl">12</div>
                </div>
                <div className="text-right">
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest mb-1">SUPPORT NETWORK</div>
                  <div className="font-display font-bold text-3xl">GLOBAL</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Media Engine Filter */}
        <section className="sticky top-16 z-40 bg-[#0d1514]/90 backdrop-blur-md border-y border-[#3b4a48]/20 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-[#0beae0] border-b-2 border-[#0beae0] pb-1">ALL COLLABS</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">TECHNOLOGY</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">MANUFACTURING</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">FINANCIAL</button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-zinc-600 font-label text-[10px] uppercase tracking-widest">
              <span>Filter Active</span>
              <span className="w-1 h-1 bg-[#0beae0] rounded-full"></span>
              <span>12 Partners</span>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Highlights */}
        <section className="py-12 px-8 overflow-hidden relative z-10">
          <div className="flex items-end justify-between mb-8 border-l-4 border-[#0beae0] pl-6">
            <div>
              <h2 className="font-display font-bold text-3xl tracking-tight uppercase">ACTIVATIONS</h2>
              <p className="text-zinc-500 font-label text-xs uppercase tracking-widest">Key sponsor events and synergy</p>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
            
            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Sponsor Tech" className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" src="/images/s1.png"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#0beae0]/40 px-2 py-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0beae0] rounded-full animate-pulse"></span>
                <span className="text-[#0beae0] font-label text-[9px] uppercase tracking-widest">HARDWARE</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase mb-2">Technical Component Supply</p>
                <p className="text-[10px] text-zinc-400 font-body uppercase tracking-widest">Sponsor Tier: PLATINUM</p>
              </div>
            </div>

            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Sponsor Soft" className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" src="/images/s2.jpg"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#3b4a48] px-2 py-1 flex items-center gap-2">
                <span className="text-white font-label text-[9px] uppercase tracking-widest">SOFTWARE</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase mb-2">Simulation & Telemetry Data</p>
                <p className="text-[10px] text-zinc-400 font-body uppercase tracking-widest">Sponsor Tier: GOLD</p>
              </div>
            </div>

            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Sponsor Soft" className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" src="/images/spons1.webp"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#3b4a48] px-2 py-1 flex items-center gap-2">
                <span className="text-white font-label text-[9px] uppercase tracking-widest">MACHINING</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase mb-2">Custom Chassis CNC Fabrication</p>
                <p className="text-[10px] text-zinc-400 font-body uppercase tracking-widest">Sponsor Tier: SILVER</p>
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
