import { teamData } from "@/lib/data/team";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Team | TEAM ARION',
  description: 'A collective of precision-driven engineers and creative strategists.',
};

export default function TeamPage() {
  return (
    <div className="bg-[#0d1514] text-[#dce4e2] font-body selection:bg-[#0beae0] selection:text-[#006560] min-h-screen relative overflow-hidden">
      
      {/* Massive Parallax Background Text (from previous request) */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none select-none opacity-[0.03]">
        <h1 className="font-display text-[15vw] md:text-[20vw] font-black uppercase tracking-tighter leading-none text-white whitespace-nowrap">
          ENGINEERS OF SPEED
        </h1>
      </div>

      <main className="pt-32 pb-20 relative z-10">
        
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 mb-24">
          <h1 className="font-display text-7xl md:text-9xl font-black uppercase tracking-tighter mb-4 leading-[0.9] text-white">
            OUR <span className="text-[#0beae0]">TEAM</span>
          </h1>
          <div className="flex justify-between items-end border-t border-[#3b4a48] pt-6">
            <p className="max-w-xl text-[#c6c6c7] font-light text-lg">
              A collective of precision-driven engineers and creative strategists pushing the boundaries of Formula Student competition. Every member is a critical component of the Arion legacy.
            </p>
            <div className="hidden md:block text-right">
              <span className="font-label text-xs tracking-widest text-[#849492] uppercase block mb-1">CURRENT ROSTER</span>
              <span className="font-display text-4xl font-bold text-white">54 MEMBERS</span>
            </div>
          </div>
        </section>

        {/* Advisory Board / Leadership Unit */}
        <section className="max-w-7xl mx-auto px-8 mb-32">
          <div className="flex flex-col items-center">
            <span className="font-label text-xs tracking-[0.3em] text-[#0beae0] uppercase mb-8">LEADERSHIP UNIT</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl">
              {/* Captain */}
              <div className="bg-[#192120]/80 backdrop-blur-md border border-[#849492]/10 p-8 flex flex-col items-center text-center rounded-lg transition-transform hover:scale-[1.02] hover:border-[#0beae0]/40 group shadow-lg">
                <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-[#0beae0] p-1 bg-[#08100f] transition-all group-hover:shadow-[0_0_30px_rgba(11,234,224,0.3)]">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4twL_32olX_ZdiJJA68MM7P1vlVn6wgaLJ6LDsen8IG_5tLcmJ_b9leHqs0lUC9deB4OJ-jimampOddKlCtPmdW6_b6DwTzUlSaG0x-uNTIXyigV0_7pWuxUC54j4pIgaV_tzEsvee2jsxW9R5kVCEhjTEdbHOwBovlzfGxtFlrhzSwT0U8Mb173SVOWoZCTOajIvmngzy0B3c2JydiroRhqou9tiOxzxfk71vvJDdvLVRYEVaTwcOfyHzDppBw4r1nSpcR7MxPu-" alt="Team Captain" className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight mb-1 text-white">Marcus Thorne</h3>
                <span className="font-label text-[#0beae0] text-xs tracking-widest uppercase mb-4">TEAM CAPTAIN</span>
                <p className="text-[#c6c6c7] text-sm leading-relaxed max-w-xs">Directing strategic operations and synchronizing inter-departmental workflows for peak performance.</p>
              </div>
              
              {/* Chief Engineer */}
              <div className="bg-[#192120]/80 backdrop-blur-md border border-[#849492]/10 p-8 flex flex-col items-center text-center rounded-lg transition-transform hover:scale-[1.02] hover:border-[#0beae0]/40 group shadow-lg">
                <div className="w-40 h-40 rounded-full overflow-hidden mb-6 border-2 border-[#0beae0] p-1 bg-[#08100f] transition-all group-hover:shadow-[0_0_30px_rgba(11,234,224,0.3)]">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtSwQPOaHSupgcgl6BOqNowN4pddk4GjkUqpbnTwh3TeRqhu6_CVC2as8JZ_kidptzDyUvDfXI24TENgwkosZS6lLkeMbFa7WhTbWzbSzQx3zqCF6-CjXtQwU-LvA9rqkuVOilgNc_xjFBcabBEmIzt1imh1gVL9KAFiKJRI5EQulaYIEpfv_779YsjHwKQvCHm4sx69FZCv5AeWJD_SYqdp60T-gnKNUu7lp3q7YhlcpF27oWpX0G9dBNn1us2RtVer2X6r7YRizE" alt="Chief Engineer" className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight mb-1 text-white">Elena Vance</h3>
                <span className="font-label text-[#0beae0] text-xs tracking-widest uppercase mb-4">CHIEF ENGINEER</span>
                <p className="text-[#c6c6c7] text-sm leading-relaxed max-w-xs">Overseeing the technical architecture and ensuring every subsystem meets precision engineering standards.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Departments Navigation (Subtle sticky bar) */}
        <div className="sticky top-16 z-40 bg-[#0d1514]/90 backdrop-blur-md border-y border-[#3b4a48]/30 py-4 mb-20 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto px-8 flex space-x-8 whitespace-nowrap">
            {teamData.map((dept) => (
              <a key={`nav-${dept.id}`} href={`#${dept.id}`} className="font-label text-[10px] tracking-widest text-[#c6c6c7] hover:text-[#0beae0] transition-colors uppercase">
                {dept.name}
              </a>
            ))}
          </div>
        </div>

        {/* Mapped Subsystems */}
        {teamData.map((dept, index) => (
          <section key={dept.id} id={dept.id} className="max-w-7xl mx-auto px-8 mb-32 scroll-mt-32">
            
            {/* Header */}
            <div className="flex items-baseline space-x-4 mb-12">
              <h2 className="font-display text-5xl font-black uppercase tracking-tighter text-white">{dept.name}</h2>
              <div className="h-[1px] flex-grow bg-[#3b4a48]/50"></div>
              <span className="font-label text-xs text-[#849492]">{(index + 1).toString().padStart(2, '0')}</span>
            </div>

            {/* HoS Rendering */}
            {dept.hos.length > 0 && (
              <div className={`mb-12 ${dept.hos.length > 2 ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-8'}`}>
                {dept.hos.map((hos) => (
                  dept.hos.length > 2 ? (
                    /* Compact 4-Grid HoS Style (e.g. Business & Management) */
                    <div key={hos.id} className="bg-[#192120]/80 backdrop-blur-md border border-[#0beae0]/30 p-4 hover:border-[#0beae0] hover:shadow-[0_0_15px_rgba(11,234,224,0.1)] transition-all flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border border-[#0beae0]/50 p-0.5 bg-[#0d1514] mb-3">
                        <img src={hos.image} alt={hos.name} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
                      </div>
                      <span className="font-label text-[#0beae0] text-[8px] tracking-[0.2em] uppercase block mb-2">{hos.role}</span>
                      <p className="font-display font-bold text-sm uppercase text-white line-clamp-1">{hos.name}</p>
                      <p className="text-[10px] text-[#c6c6c7] mt-1 line-clamp-1">{hos.focus}</p>
                    </div>
                  ) : (
                    /* Large Flex HoS Style (e.g. Powertrain, Chassis) */
                    <div key={hos.id} className="bg-[#192120]/80 backdrop-blur-md border border-[#849492]/10 p-6 flex gap-6 items-center border-l-4 border-l-[#0beae0] hover:bg-[#192120] transition-colors shadow-sm">
                      <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#0beae0]/50 p-0.5 bg-[#2e3635]">
                        <img src={hos.image} alt={hos.name} className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="font-label text-[#0beae0] text-[10px] tracking-[0.2em] uppercase line-clamp-1">{hos.role}</span>
                        <h4 className="font-display text-xl font-bold uppercase mb-1 text-white line-clamp-1">{hos.name}</h4>
                        <p className="text-[#c6c6c7] text-xs line-clamp-2">{hos.focus}</p>
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Members Rendering Grid */}
            {dept.members.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dept.members.map((member) => (
                  <div key={member.id} className="bg-[#192120]/80 backdrop-blur-md border border-[#3b4a48]/40 hover:border-[#0beae0]/40 transition-colors p-4 group shadow-sm hover:shadow-[0_0_10px_rgba(11,234,224,0.05)] cursor-default">
                    <p className="font-display font-bold text-sm uppercase text-white group-hover:text-[#0beae0] transition-colors line-clamp-1">{member.name}</p>
                    <p className="font-label text-[9px] text-[#849492] tracking-wider uppercase mt-1 line-clamp-1">{member.focus}</p>
                  </div>
                ))}
              </div>
            )}
            
          </section>
        ))}

      </main>
    </div>
  );
}
