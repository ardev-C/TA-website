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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          <Link href="/gallery/arion-in-action" className="lg:col-span-8 block">
            <div className="relative aspect-video min-h-[400px] border border-white/10 overflow-hidden">
              <img className="w-full h-full object-cover opacity-60" src="/images/Car_1.jpeg" />
              <div className="absolute bottom-6 left-6">
                <h2 className="text-4xl font-bold text-white">ARION IN ACTION</h2>
              </div>
            </div>
          </Link>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/gallery/formula-bharat-2026">
              <div className="relative h-[200px] border border-white/10 overflow-hidden">
                <img className="w-full h-full object-cover opacity-60" src="/images/Car_1.jpeg" />
                <div className="absolute bottom-4 left-4 text-white">FORMULA BHARAT 2026</div>
              </div>
            </Link>

            <Link href="/gallery/sponsor-x-arion">
              <div className="relative h-[200px] border border-white/10 overflow-hidden">
                <img className="w-full h-full object-cover opacity-60" src="/images/Car_1.jpeg" />
                <div className="absolute bottom-4 left-4 text-white">SPONSOR X ARION</div>
              </div>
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