import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Arion In Action | TEAM ARION',
  description: 'Team Arion in Action',
};

export default function ArionInActionPage() {
  return (
    <div className="bg-[#0d1514] text-[#dce4e2] font-body selection:bg-[#0beae0] selection:text-[#006560] min-h-screen">
      <main className="pt-24 pb-24 relative">
        <div 
          className="fixed inset-0 z-10 pointer-events-none opacity-[0.05]" 
          style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuADoStbJRoGoJQb0TEujCQQEx_cZ9PO9MIDRw42LVU7Zp7554pG7XB0MKQcjWiQpFA1XKEyBQYMhUfoYNNShdqXiXQ2O_YVa3G48zQRGa54c6WzLAc2DrKW8U_2g2sKr-P3-M6EEyJPC1p8m2tAryehPfrgeYs3GBOjCwGA9K3y89i7vdbCR_Td8t1nU2YGi9Rs4NnSo-Myk2Q-4Jnk-rvavWuydt9e_LBYN3Cn6NObgpvULHi4ZHz2iP57s17DRMm9Yd8QiyYD5vYL)' }}
        />
        
        {/* Hero Cinematic Section */}
        <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden mt-[-6rem]">
          <div className="absolute inset-0 bg-[#08100f]">
            <img 
              className="w-full h-full object-cover opacity-60" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC06iQCAN2sJWyI6M5JHTYPwIPtgvVG9EXSMojLEchtr5n0a9HFyeBIcONUfUbRsZf944UtNciXsMu2P7Wyoq-FsCx3UkCHz9XpJvztWF_N_sSOm3tfrajrh5ecgkGt0e6FAYAtktpUMVWKy8E9ppHmKIiUC0Js1Rcw_Ykb_GZTh0J-5jhxawuvT8lhR0P0xJcFeTfXVQAEQKe-OF6Y8IV7CsrwrzXH1uZqf8-4W4zJvhvAxKOGZndRNbuZ7a9LRPIh08O3S0elH7ZE"
              alt="Arion On Track"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1514] via-transparent to-transparent"></div>
          </div>
          
          {/* Hero Content Overlay */}
          <div className="relative z-10 px-12 pb-24 flex flex-col items-start w-full">
            <div className="flex items-center space-x-4 mb-6">
              <span className="bg-[#ffb4ab] px-2 py-0.5 text-[10px] font-bold text-[#690005] uppercase tracking-tighter flex items-center">
                <span className="w-1.5 h-1.5 bg-[#690005] rounded-full mr-1.5 animate-pulse"></span> LIVE TELEMETRY
              </span>
              <span className="text-[#9efff7] font-display text-xs tracking-[0.3em] font-light">TEST_RUN // CIRCUIT_DE_LA_SARTHE</span>
            </div>
            
            <h1 className="font-display font-black text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-tighter text-[#dce4e2] uppercase mb-8">
              ARION <span className="text-[#0beae0] block">ACTION</span>
            </h1>
            
            <div className="flex items-center space-x-12 w-full max-w-4xl border-t border-[#3b4a48]/30 pt-8">
              <div className="flex flex-col">
                <span className="text-[10px] font-label font-medium uppercase tracking-[0.2em] text-[#849492]">CURRENT VELOCITY</span>
                <span className="font-display font-bold text-4xl text-[#9efff7]">142 <span className="text-sm font-light text-[#849492]">KM/H</span></span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-label font-medium uppercase tracking-[0.2em] text-[#849492]">LATERAL FORCE</span>
                <span className="font-display font-bold text-4xl text-[#9efff7]">2.4 <span className="text-sm font-light text-[#849492]">G</span></span>
              </div>
              <div className="flex-grow"></div>
              <button className="group flex items-center justify-center w-20 h-20 border border-[#9efff7] text-[#9efff7] hover:bg-[#9efff7] hover:text-[#003734] transition-all duration-500 rounded-full">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              </button>
            </div>
          </div>
        </section>

        {/* Filters & Lab Grid */}
        <section className="bg-[#0d1514] px-6 md:px-12 py-20 relative z-10">
          
          {/* High-Tech Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16 border-y border-[#3b4a48]/20 py-6">
            <button className="px-8 py-2 bg-[#0beae0] text-[#006560] font-display font-bold text-[10px] tracking-[0.2em] transition-all duration-300">ALL</button>
            <button className="px-8 py-2 border border-[#3b4a48]/50 text-[#849492] hover:text-[#9efff7] hover:border-[#9efff7] font-display font-bold text-[10px] tracking-[0.2em] transition-all duration-300">TRACK</button>
            <button className="px-8 py-2 border border-[#3b4a48]/50 text-[#849492] hover:text-[#9efff7] hover:border-[#9efff7] font-display font-bold text-[10px] tracking-[0.2em] transition-all duration-300">TESTING</button>
            <button className="px-8 py-2 border border-[#3b4a48]/50 text-[#849492] hover:text-[#9efff7] hover:border-[#9efff7] font-display font-bold text-[10px] tracking-[0.2em] transition-all duration-300">BUILD</button>
            <button className="px-8 py-2 border border-[#3b4a48]/50 text-[#849492] hover:text-[#9efff7] hover:border-[#9efff7] font-display font-bold text-[10px] tracking-[0.2em] transition-all duration-300">REELS</button>
          </div>

          {/* Masonry-style Bento Grid using Tailwind arbitrary classes */}
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] auto-rows-[250px] grid-flow-dense gap-4 max-w-[1600px] mx-auto">
            
            {/* Large Featured Card (span 2x2) */}
            <div className="col-span-1 md:col-span-2 row-span-2 relative group overflow-hidden bg-[#151d1c] border border-[#3b4a48]/30">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoASoDrcLayt5byie5hzBXpGyW8A0vNdkxORFYDtpKU6n7IyYObQJgOy63X6RHGxTdIzpmMTMwpSJSou5jVzdCXFHp_Ghthd4_oENsjW_lCNxw6Bbzwp0TvzN43HaLYN74QhPnWT0YMy1d5ynVedcFkgTttLzPHuZMsum56Nd-4ACbkt_PDbgAYZYJVLQS_1Wj0HXU1JYwbtA0qqNUWKwJFNglArlIhBdyUeZR1yiblmw79olkAv4_WdMgrAYmNmrST6NUZPMUkGTp"
                alt="Aerodynamic Profiling"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60"></div>
              <div className="absolute top-4 left-4 flex flex-col space-y-1">
                <span className="bg-[#0beae0] text-[#006560] px-2 py-0.5 text-[9px] font-black tracking-widest uppercase">RUN // TEST_03</span>
                <span className="text-[9px] font-label text-white/50 tracking-tighter uppercase">LOCATION: WORKSHOP_04</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#dce4e2] uppercase tracking-tight">Aerodynamic Profiling</h3>
                  <p className="text-xs text-[#849492] font-body max-w-xs mt-2 uppercase tracking-wide">Final carbon layup inspection for the front wing assembly prior to testing.</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-display font-bold text-xl text-[#9efff7]">DRS ACTIVE</span>
                  <span className="text-[10px] text-[#849492] uppercase tracking-widest">STATUS_OK</span>
                </div>
              </div>
            </div>

            {/* Vertical Reel (span 1x2 row) */}
            <div className="row-span-2 relative group overflow-hidden bg-[#151d1c] border border-[#3b4a48]/30">
              <div className="absolute inset-0 bg-zinc-900">
                <img 
                  className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQrP-lP_-b4Y0N3nx-jUl5INdcbwtaGLT4UULqIYtW8B6e6sRTi5zzkCnkvO4SakSeskOAv6rRA5m93LwiYhW2UlQ092dwBpNXktYiX-_QwmEKtyeOmSHuzqGuuE2bcEI7dqwpcqQA8jSpVZvaPm82UUZHGugmym960Ah2HX36aYmfghHSVg5uUnItvNZe8BfeQ0eYU13zrJoWNq8HF1mkdf293qsLhgDBYESS4FFuC4APgflmbj0MuFYgYXLiDMfgLQsrRYVK_qxN"
                  alt="Cockpit View"
                />
              </div>
              <div className="absolute inset-0 border-[8px] border-[#0d1514] pointer-events-none opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-[#9efff7] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
              </div>
              <div className="absolute bottom-4 left-4">
                <span className="text-[10px] font-display font-bold text-[#9efff7] uppercase tracking-[0.2em]">POV: COCKPIT VIEW</span>
              </div>
            </div>

            {/* Medium Landscape (span 1x1 default) */}
            <div className="col-span-1 md:col-span-2 relative group overflow-hidden bg-[#151d1c] border border-[#3b4a48]/30">
              <img 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6U52VBqzlmEL_xfjQ_mXaJV7lpkTDix0NwDF7J0ClzbA53Y3JnUFhp1HDETFmIXoouLxM5YtNmhlZMTNFSchu0zxBjp0sg9Bafdqq1nX2eusw_4kRn79ZcJ2wPw6CMrftV488uUkkCEY12XHPoMi9G2PHg5bcKOIgSVje15OL5DZjulTCMhqMI8j4H3WPyW1VlKYTDUEefKoQ7GkOavZi0IW47CKE0YxAMjj-WSGSjg92zt5YzLBgVy-TosZuL7E344WgTCgw5Ku4"
                alt="Tires spinning"
              />
              <div className="absolute top-2 right-2 bg-[#0d1514]/80 backdrop-blur-sm p-1">
                <span className="text-[10px] font-mono text-[#9efff7]">CAM_08</span>
              </div>
              <div className="absolute bottom-2 left-2 flex gap-2">
                <span className="text-[9px] px-1.5 py-0.5 border border-[#9efff7]/30 text-[#9efff7] bg-[#0d1514]/50">142 KM/H</span>
              </div>
            </div>

            {/* Small Square Data (span 1x1 default) */}
            <div className="relative group overflow-hidden bg-[#2e3635] border border-[#9efff7]/20 flex flex-col items-center justify-center p-6 text-center">
              <span className="material-symbols-outlined text-[#9efff7] text-4xl mb-3">terminal</span>
              <span className="font-display font-bold text-xs tracking-widest text-[#dce4e2] uppercase mb-1">DATA LOG</span>
              <span className="font-mono text-[9px] text-[#849492]">ENCRYPTED_STREAM_024</span>
              <div className="mt-4 w-full h-1 bg-[#3b4a48] overflow-hidden">
                <div className="w-3/4 h-full bg-[#9efff7] animate-pulse"></div>
              </div>
            </div>

            {/* Medium Card (span 1x1 default) */}
            <div className="relative group overflow-hidden bg-[#151d1c] border border-[#3b4a48]/30">
              <img 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhR63uDggk1ZtWq7J3V2_XxiIDTDvvb7Lzy2yYGEa2VrwaNyf3dSZKulrnK7WUfxrrbbAlHHLfjSKEAuK2Mi8elPLAHXbsU5c-yDxyb6--68TyXJiMIwJ0tvtt8gQr5M5_XYTdqcoNKgADxlFHUkEJVWOrzk_z_cIV0I0HKvOYHmFTBgJxCpeZop5nK44xxMY1iFxNbYCriefw0dy5lcOhDTucd79ACmDEI_yxbB-_ACbR8V3YoFhS2kaFfsLLI6I8-lp0GTvc9liG"
                alt="Electronics Lab"
              />
              <div className="absolute inset-0 bg-[#9efff7]/5 group-hover:bg-transparent"></div>
              <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <span className="text-[10px] font-label text-[#9efff7] font-bold tracking-[0.1em] block mb-1">ELECTRONICS LAB</span>
                <span className="text-xs text-white/70 uppercase">Telemetry Hub Configuration</span>
              </div>
            </div>

            {/* Data Card (span 2x2) */}
            <div className="col-span-1 md:col-span-2 row-span-2 relative group overflow-hidden border border-[#3b4a48]/30 p-8 flex flex-col justify-between bg-[#0d1514]">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-display font-black text-[#9efff7] tracking-[0.3em] uppercase">SYSTEMS ANALYSIS</span>
                  <h4 className="font-display font-bold text-4xl text-[#dce4e2] mt-2 uppercase tracking-tighter leading-none">THERMAL<br/>MAPPING</h4>
                </div>
                <span className="text-[10px] font-mono text-[#849492]">RUN_ID: 9942-AX</span>
              </div>
              <div className="flex items-end gap-12 mt-12">
                <div className="flex-grow flex items-end gap-1">
                  <div className="w-2 bg-[#9efff7]/20 h-12"></div>
                  <div className="w-2 bg-[#9efff7]/40 h-16"></div>
                  <div className="w-2 bg-[#9efff7]/60 h-24"></div>
                  <div className="w-2 bg-[#9efff7] h-20"></div>
                  <div className="w-2 bg-[#9efff7]/30 h-14"></div>
                  <div className="w-2 bg-[#9efff7]/80 h-28"></div>
                  <div className="w-2 bg-[#9efff7] h-22"></div>
                  <div className="w-2 bg-[#9efff7]/20 h-10"></div>
                </div>
                <div className="text-right">
                  <span className="block font-display font-black text-5xl text-[#dce4e2]">94<span className="text-lg text-[#9efff7]">°C</span></span>
                  <span className="text-[10px] text-[#849492] uppercase tracking-widest">BRAKE TEMP CRITICAL</span>
                </div>
              </div>
            </div>

          </div>

          {/* Load More Anchor */}
          <div className="mt-20 flex justify-center">
            <button className="group relative px-12 py-4 overflow-hidden border border-[#3b4a48]">
              <span className="relative z-10 font-display font-bold text-xs tracking-[0.4em] text-[#dce4e2] group-hover:text-[#0d1514] transition-colors duration-300 uppercase">SYNCHRONIZE DATABASE</span>
              <div className="absolute inset-0 bg-[#9efff7] translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
          
        </section>
      </main>
    </div>
  );
}
