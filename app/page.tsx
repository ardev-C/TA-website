"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative h-[921px] flex items-center justify-center overflow-hidden border-b border-outline-variant/20 -mt-20">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
        >
          <source src="/videos/LandingPageVideo.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none"></div>
        <div className="absolute inset-0 speed-lines z-0 pointer-events-none"></div>
        <div className="absolute inset-0 kinetic-gradient z-0 opacity-80 pointer-events-none"></div>
        <div className="relative z-10 container mx-auto px-6 text-center mt-20">
          <p className="font-display font-bold text-primary-container tracking-[0.3em] text-sm md:text-base mb-4 uppercase">
            FORMULA STUDENT INDIA — 2025
          </p>
          <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-white tracking-tighter leading-none mb-8">
            BUILT TO BREAK<br />LIMITS
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="w-full md:w-auto px-10 py-4 bg-primary-container text-on-primary-container font-display font-bold tracking-widest text-lg hover:brightness-110 transition-all border border-primary-container">
              ENGINEERING SPECS
            </button>
            <button className="w-full md:w-auto px-10 py-4 border border-outline-variant text-white font-display font-bold tracking-widest text-lg hover:bg-white/5 transition-all">
              VIEW ROSTER
            </button>
          </div>
        </div>
        
        {/* Kinetic Anchor Decor */}
        <div className="absolute bottom-10 left-10 hidden xl:block">
          <div className="flex items-center gap-4 text-outline-variant">
            <span className="font-body text-[10px] tracking-widest uppercase">LATERAL_G FORCE</span>
            <div className="w-32 h-[1px] bg-outline-variant/30 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-primary-container"></div>
            </div>
            <span className="font-display font-bold text-white text-xs">2.4 G</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-surface-container-lowest py-24 border-b border-outline-variant/20 relative">
        <div className="container mx-auto px-6 flex flex-col md:flex-row gap-16">
          <div className="md:w-12 flex items-center">
            <h2 className="font-display font-black text-4xl text-outline-variant/20 uppercase tracking-tighter whitespace-nowrap md:rotate-180 md:[writing-mode:vertical-lr]">
              ABOUT US
            </h2>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-outline-variant/20">
              <div className="flex flex-col gap-2">
                <span className="font-display font-black text-5xl text-white">3</span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">SEASONS COMPLETED</span>
              </div>
              <div className="md:border-l border-t md:border-t-0 border-primary-container/30 md:pl-8 pt-8 md:pt-0 flex flex-col gap-2">
                <span className="font-display font-black text-5xl text-white">40+</span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">ACTIVE MEMBERS</span>
              </div>
              <div className="md:border-l border-t md:border-t-0 border-primary-container/30 md:pl-8 pt-8 md:pt-0 flex flex-col gap-2">
                <span className="font-display font-black text-5xl text-white">TOP 10</span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">NATIONAL RANKING</span>
              </div>
            </div>
            <p className="mt-12 text-on-surface-variant font-body leading-relaxed max-w-3xl text-lg">
              We are Arion Engineering Lab, a collective of visionaries, mechanics, and computational designers at the forefront of Formula Student India. Every component we machine is a testament to our pursuit of kinematic perfection.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-0 grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Mission */}
        <div className="relative p-12 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-outline-variant/20 overflow-hidden group">
          <span className="absolute top-0 right-0 font-display font-black text-[20rem] text-white/5 -translate-y-1/4 translate-x-1/4 select-none">01</span>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-primary-container mb-8"></div>
            <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-4 block">THE CORE MISSION</span>
            <h3 className="font-display font-bold text-4xl text-white mb-6 uppercase tracking-tight">PRECISION BEYOND<br />THE CHASSIS</h3>
            <p className="text-on-surface-variant max-w-md leading-relaxed font-body">To push the boundaries of automotive engineering through rigorous testing, computational fluid dynamics, and absolute discipline in the workshop.</p>
          </div>
        </div>
        
        {/* Vision */}
        <div className="relative p-12 lg:p-24 flex flex-col justify-center overflow-hidden group">
          <span className="absolute top-0 right-0 font-display font-black text-[20rem] text-white/5 -translate-y-1/4 translate-x-1/4 select-none">02</span>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-primary-container mb-8"></div>
            <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-4 block">THE LONG VISION</span>
            <h3 className="font-display font-bold text-4xl text-white mb-6 uppercase tracking-tight">DEFINING THE<br />ELECTRIC FUTURE</h3>
            <p className="text-on-surface-variant max-w-md leading-relaxed font-body">To evolve into a global leader in high-performance electric powertrains, setting new standards for efficiency and raw power delivery.</p>
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <section className="bg-surface-container-low py-24 border-t border-outline-variant/20">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-2 block">ADVISORY BOARD</span>
              <h2 className="font-display font-black text-5xl text-white uppercase tracking-tight">MENTORS</h2>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 border border-outline-variant flex items-center justify-center hover:bg-primary hover:border-primary hover:text-on-primary-container transition-all">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 border border-outline-variant flex items-center justify-center hover:bg-primary hover:border-primary hover:text-on-primary-container transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Mentor Card 1 */}
            <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <Image src="/images/mentor-1.png" fill alt="Dr. Arnav Shah" className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-6">
                <h4 className="font-display font-bold text-xl text-white uppercase tracking-tight">DR. ARNAV SHAH</h4>
                <p className="font-body text-on-surface-variant text-[10px] tracking-widest uppercase mt-1">AERODYNAMICS HEAD</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
            </div>
            
            {/* Mentor Card 2 */}
            <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <Image src="/images/mentor-2.png" fill alt="Priya Verma" className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-6">
                <h4 className="font-display font-bold text-xl text-white uppercase tracking-tight">PRIYA VERMA</h4>
                <p className="font-body text-on-surface-variant text-[10px] tracking-widest uppercase mt-1">POWERTRAIN SPECIALIST</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
            </div>
            
            {/* Mentor Card 3 */}
            <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <Image src="/images/mentor-3.png" fill alt="Kabir Malhotra" className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-6">
                <h4 className="font-display font-bold text-xl text-white uppercase tracking-tight">KABIR MALHOTRA</h4>
                <p className="font-body text-on-surface-variant text-[10px] tracking-widest uppercase mt-1">VEHICLE DYNAMICS</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
            </div>
            
            {/* Mentor Card 4 */}
            <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden relative">
                <Image src="/images/mentor-4.png" fill alt="Sara Khan" className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-6">
                <h4 className="font-display font-bold text-xl text-white uppercase tracking-tight">SARA KHAN</h4>
                <p className="font-body text-on-surface-variant text-[10px] tracking-widest uppercase mt-1">CHASSIS DESIGN LEAD</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
