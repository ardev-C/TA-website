import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Formula Bharat 2026 | TEAM ARION',
  description: 'Road to Coimbatore',
};

export default function FormulaBharatPage() {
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
              alt="Formula Bharat Competition" 
              className="w-full h-full object-cover opacity-60" 
              src="/images/2.webp"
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
              Live Telemetry
            </div>
            <div className="mt-2 font-display font-bold text-xl tracking-tight">11.0168° N, 76.9558° E</div>
            <div className="text-zinc-500 font-label text-[10px] uppercase mt-1">Sess_id: KARI_MOTOR_SPEEDWAY</div>
          </div>
          
          <div className="absolute bottom-24 left-12 right-12 flex flex-col items-start z-10">
            <h1 className="font-display font-black text-6xl md:text-9xl tracking-tighter leading-none mb-6 uppercase">
              FORMULA BHARAT <span className="text-[#0beae0] italic block">2026</span>
            </h1>
            
            <div className="flex items-center gap-12 w-full border-t border-[#3b4a48]/30 pt-8">
              <button className="group flex items-center gap-4 hover:opacity-80 transition-opacity">
                <div className="w-16 h-16 rounded-full border border-[#0beae0] flex items-center justify-center bg-[#0beae0]/10">
                  <span className="material-symbols-outlined text-[#0beae0] text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </div>
                <div className="text-left">
                  <div className="font-display font-bold uppercase tracking-widest text-lg">ROAD TO KARI</div>
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest">DURATION: 12 MONTHS // ENGINEERING</div>
                </div>
              </button>
              
              <div className="hidden lg:flex flex-1 justify-end gap-16">
                <div className="text-right">
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest mb-1">TARGET LAYOUT</div>
                  <div className="font-display font-bold text-3xl">COIMBATORE</div>
                </div>
                <div className="text-right">
                  <div className="text-zinc-500 font-label text-[10px] uppercase tracking-widest mb-1">COMPETITION</div>
                  <div className="font-display font-bold text-3xl">FB 2026</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Coordinate Markers */}
          <div className="absolute top-0 right-0 p-4 font-label text-[8px] text-zinc-700 select-none">
            [X: 192.2 // Y: 44.1 // Z: 0.0]
          </div>
        </section>

        {/* Media Engine Filter */}
        <section className="sticky top-16 z-40 bg-[#0d1514]/90 backdrop-blur-md border-y border-[#3b4a48]/20 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-[#0beae0] border-b-2 border-[#0beae0] pb-1">ALL</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">STATICS</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">DYNAMICS</button>
              <button className="font-display font-bold text-xs tracking-[0.3em] uppercase text-zinc-500 hover:text-white transition-colors pb-1">BUSINESS</button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-zinc-600 font-label text-[10px] uppercase tracking-widest">
              <span>Filter Active</span>
              <span className="w-1 h-1 bg-[#0beae0] rounded-full"></span>
              <span>12 Events Found</span>
            </div>
          </div>
        </section>

        {/* Vertical Feed Section */}
        <section className="py-12 px-8 overflow-hidden relative z-10">
          <div className="flex items-end justify-between mb-8 border-l-4 border-[#0beae0] pl-6">
            <div>
              <h2 className="font-display font-bold text-3xl tracking-tight uppercase">VERTICAL FEED</h2>
              <p className="text-zinc-500 font-label text-xs uppercase tracking-widest">Competition preparations</p>
            </div>
            <button className="font-label text-xs uppercase tracking-widest border border-[#3b4a48] px-4 py-2 hover:bg-[#0beae0]/10 hover:border-[#0beae0] transition-all">VIEW ALL REELS</button>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
            {/* Reel Card 1 */}
            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Design Phase" className="w-full h-full object-cover" src="/images/d_1.jpeg"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#0beae0]/40 px-2 py-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0beae0] rounded-full animate-pulse"></span>
                <span className="text-[#0beae0] font-label text-[9px] uppercase tracking-widest">REEL // STATICS</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase">Design Validation & Technical Scrutineering Prep</p>
              </div>
            </div>

             {/* Reel Card 2 */}
            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Build Phase" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXXLKtM1wFrUWDhOX4TGONEfNJjHEDzfNmYumW9-kTXlR3mMCJARrkwLmyxsExOkHKtlPs3WfePLxlKuu2FhP4Bc-wyP0cWrjm3gK-4Px8hco7FSEST_6X81YOj4lb3l1Ts-DkTZ-xPnA8fCISYIehNYPJsBca242VNapFINPgWm2Hh-DU1_ZLZfb9y0x2VAKOzosfMbQBhOin5CcVpswwAJnvMDwm9D1V1qUzveHoDzlDWYYnHU_nRK9H52kDo1vKt9SbwiBULwce"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#3b4a48] px-2 py-1 flex items-center gap-2">
                <span className="text-white font-label text-[9px] uppercase tracking-widest">REEL // BUILD</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                 <p className="font-display font-bold text-sm leading-tight text-white uppercase">Powertrain Assembly & Dyno Testing</p>
              </div>
            </div>

            {/* Reel Card 3 */}
            <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Team strategy" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJPw3Tz884CH_xAGjQ3TwBICrA5Io409g_YJuwbzoUreIkE9a8X7tS87-N_dG2bvRYT5jmL7OsLMOvH09KpoNIR6YdJ7xacCdICOQ5zoIyFdDbH7_Hp89qU2f7X279sxpBvmG-4PMnpcubC58mJBR41OGqpE4MYbrbU7nyA3XB73zsTx1U7E_bONJFDPeiFudiw_a6lzeoN4oXaxF65YwV9xPGFZGEHh3zk-qbHyK839kZ7GQmzXF_ySzl4wZmJQJiGCuHKMR88Q3h"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#3b4a48] px-2 py-1 flex items-center gap-2">
                 <span className="text-white font-label text-[9px] uppercase tracking-widest">REEL // TEAM</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase">Strategy meeting: Business Plan Presentation</p>
              </div>
            </div>
             
             {/* Reel Card 4 */}
             <div className="flex-none w-[280px] aspect-[9/16] relative group cursor-pointer snap-start border border-[#3b4a48]/30 hover:border-[#0beae0] transition-colors">
              <img alt="Track testing" className="w-full h-full object-cover" src="/images/d_2.jpeg"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-[#0beae0]/40 px-2 py-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0beae0] rounded-full animate-pulse"></span>
                <span className="text-[#0beae0] font-label text-[9px] uppercase tracking-widest">REEL // TRACK</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display font-bold text-sm leading-tight text-white uppercase">Endurance Test & AutoX prep</p>
              </div>
            </div>

          </div>
        </section>

        {/* Technical Data Overlay Footer for Main View */}
        <div className="px-8 mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
          <div className="border border-[#3b4a48]/20 p-4 bg-[#151d1c]">
            <div className="font-label text-[10px] uppercase text-zinc-500 tracking-widest mb-2">Team Readiness</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#0beae0]"></div>
              </div>
              <span className="font-display font-bold text-xs text-[#0beae0]">75%</span>
            </div>
          </div>
          <div className="border border-[#3b4a48]/20 p-4 bg-[#151d1c]">
            <div className="font-label text-[10px] uppercase text-zinc-500 tracking-widest mb-2">Build Phase</div>
            <div className="font-display font-bold text-xl text-white">CHASSIS <span className="text-[10px] text-zinc-600">IN PROGRESS</span></div>
          </div>
          <div className="border border-[#3b4a48]/20 p-4 bg-[#151d1c]">
            <div className="font-label text-[10px] uppercase text-zinc-500 tracking-widest mb-2">Target Event</div>
            <div className="font-display font-bold text-xl text-white">FB 2026 <span className="text-[10px] text-zinc-600">JANUARY</span></div>
          </div>
          <div className="border border-[#3b4a48]/20 p-4 bg-[#151d1c]">
            <div className="font-label text-[10px] uppercase text-zinc-500 tracking-widest mb-2">Status</div>
            <div className="font-display font-bold text-xl text-white">NOMINAL <span className="text-[10px] text-zinc-600">ON TRACK</span></div>
          </div>
        </div>
      </main>
    </div>
  );
}
