"use client";

import InteractiveBentoGallery from "@/components/UI/photo_grid";
import { motion } from "framer-motion";
import Link from "next/link";


export default function GalleryPage() {

  const mediaItems = [
    {
      id: 1,
      type: "video",
      title: "PLATINUM // ENDURANCE REEL",
      desc: "Sponsor visibility during endurance",
      url: "/videos/car_video.mp4",
      span: "md:col-span-3 md:row-span-3 col-span-2",
    },
    {
      id: 2,
      type: "image",
      title: "POST // GRID LINEUP",
      desc: "Race lineup moment",
      url: "/images/Car_1.jpeg",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 3,
      type: "video",
      title: "REEL // PIT ACTION",
      desc: "Team in action",
      url: "/videos/car_video.mp4",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 4,
      type: "image",
      title: "POST // AERO DETAIL",
      desc: "Engineering focus",
      url: "/images/Car_1.jpeg",
      span: "md:col-span-1 md:row-span-3",
    },
    {
      id: 5,
      type: "image",
      title: "POST // TEAM MOMENT",
      desc: "Crew performance",
      url: "/images/Car_1.jpeg",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 6,
      type: "video",
      title: "REEL // TRACK RUN",
      desc: "High speed testing",
      url: "/videos/car_video.mp4",
      span: "md:col-span-2 md:row-span-2",
    },
  ];

  return (
    <div className="font-body min-h-screen bg-[#0E0E0E]">

      {/* HERO */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0E0E0E] z-10"></div>
          <img 
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
            src="/images/Car_1.jpeg"
          />
        </div>

        <div className="relative z-20 text-center px-6 mt-12">
          <span className="text-cyan-400 tracking-[0.4em] uppercase text-[10px] mb-4 block">
            OFFICIAL MEDIA REPOSITORY v4.0
          </span>

          <h1 className="font-black text-6xl md:text-8xl uppercase tracking-tighter text-white">
            THE ARION <br/>
            <span className="text-cyan-400">ARCHIVE</span>
          </h1>
        </div>
      </section>

      {/* FEATURE CARDS (UNCHANGED) */}
      <section className="max-w-[1920px] mx-auto px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 perspective-1000">

          <Link href="/gallery/arion-in-action" className="lg:col-span-8 block outline-none">
            <motion.div 
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative aspect-video min-h-[400px] border border-white/10 overflow-hidden shadow-lg hover:shadow-[0_20px_40px_-15px_rgba(11,234,224,0.3)] hover:border-cyan-400/50 transition-colors duration-500 rounded-sm"
            >
              <motion.img 
                className="w-full h-full object-cover opacity-60 grayscale transition-all duration-700" 
                src="/images/Car_1.jpeg" 
                whileHover={{ scale: 1.1, filter: "grayscale(0%)", opacity: 0.8 }}
                transition={{ duration: 0.7 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/50 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 left-6 z-20">
                <h2 className="text-4xl font-bold text-white uppercase tracking-tighter drop-shadow-lg">ARION IN ACTION</h2>
              </div>
            </motion.div>
          </Link>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/gallery/formula-bharat-2026" className="flex-1 block outline-none">
              <motion.div 
                whileHover={{ scale: 1.03, rotateX: -2, rotateY: 2, y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative h-full min-h-[200px] border border-white/10 overflow-hidden hover:border-cyan-400/50 shadow-md hover:shadow-[0_15px_30px_-10px_rgba(11,234,224,0.2)] transition-colors duration-500 rounded-sm"
              >
                <motion.img 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale transition-all duration-700" 
                  src="/images/Car_1.jpeg" 
                  whileHover={{ scale: 1.1, filter: "grayscale(0%)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold uppercase z-20 drop-shadow-md">FORMULA BHARAT 2026</div>
              </motion.div>
            </Link>

            <Link href="/gallery/sponsor-x-arion" className="flex-1 block outline-none">
              <motion.div 
                whileHover={{ scale: 1.03, rotateX: 2, rotateY: 2, y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative h-full min-h-[200px] border border-white/10 overflow-hidden hover:border-cyan-400/50 shadow-md hover:shadow-[0_15px_30px_-10px_rgba(11,234,224,0.2)] transition-colors duration-500 rounded-sm"
              >
                <motion.img 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale transition-all duration-700" 
                  src="/images/Car_1.jpeg" 
                  whileHover={{ scale: 1.1, filter: "grayscale(0%)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 left-4 text-white font-bold uppercase z-20 drop-shadow-md">SPONSOR X ARION</div>
              </motion.div>
            </Link>
          </div>

        </div>
      </section>

      {/* ✅ NEW MEDIA VAULT (FIXED) */}
      <section className="max-w-[1920px] mx-auto px-6 md:px-12 pb-24">

        <div className="mb-12">
          <h2 className="font-black text-4xl uppercase tracking-tighter text-white">
            MEDIA VAULT
          </h2>
          <p className="text-cyan-400 text-sm uppercase tracking-[0.2em] mt-2">
            FILTERING ENGINE v1.2
          </p>
        </div>

        {/* 🔥 BENTO GALLERY */}
        <InteractiveBentoGallery mediaItems={mediaItems} />

        {/* LOAD MORE */}
        <div className="mt-16 flex justify-center">
          <button className="flex flex-col items-center gap-2">
            <span className="text-white/50 hover:text-cyan-400 text-xs tracking-[0.3em]">
              LOAD MORE DATA
            </span>
            <span className="text-cyan-400 animate-bounce">
              ↓
            </span>
          </button>
        </div>

      </section>

    </div>
  );
}