"use client";

import { useState } from "react";
import CarViewer from "@/components/3D/CarViewer";
import ViewControls from "@/components/viewer/ViewControls";
import SidePanel from "@/components/viewer/SidePanel";

export default function OurCarPage() {
  const [view, setView] = useState("360");
  const [focus, setFocus] = useState<string | null>(null);

  return (
    <div className="h-screen w-full flex bg-[#050505] text-white overflow-hidden">
      
     
      <div className="flex-1 relative flex items-center justify-center">


        {/* 🌌 RADIAL GLOW BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.12),transparent_60%)]" />

        {/* 🔲 GRID OVERLAY */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,200,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,200,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* 🔥 CENTER GLOW (MAIN EFFECT) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-cyan-400/20 blur-[120px] rounded-full" />
        </div>

        {/* 🧠 STATUS PANEL */}

        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.08),transparent_70%)]" />

        

        <div className="absolute top-20 left-10 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-lg text-xs w-[200px]">
          <div className="flex justify-between mb-2">
            <span className="text-white/60">STATUS</span>
            <span className="text-green-400 text-[10px]">ACTIVE</span>
          </div>

          <div className="mt-3">
            <p className="text-white/50 text-[10px]">BATT CHARGE</p>
            <div className="h-1 bg-white/10 rounded mt-1">
              <div className="h-1 bg-cyan-400 w-[88%]" />
            </div>
            <p className="text-right text-[10px] mt-1">88%</p>
          </div>

          <div className="mt-3">
            <p className="text-white/50 text-[10px]">CORE TEMP</p>
            <p className="text-right text-sm text-white">34.2°C</p>
          </div>
        </div>


        {/* 🧱 3D VIEWER */}
        <div className="w-[650px] h-[650px] relative z-10">
          <CarViewer view={view} focus={focus} />
        </div>

        {/* 🎮 CONTROLS */}

        
        <div className="w-[600px] h-[600px] relative">
          <CarViewer view={view} focus={focus} />
        </div>

        

        <ViewControls view={view} setView={setView} />

      </div>


      {/* RIGHT: SIDE PANEL */}

     

      <SidePanel setFocus={setFocus} />

    </div>
  );
}