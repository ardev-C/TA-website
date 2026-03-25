"use client";

export default function SidePanel({ setFocus }: any) {
  const parts = [
    { name: "AERODYNAMICS", key: "aero" },
    { name: "POWERTRAIN", key: "power" },
    { name: "SUSPENSION", key: "suspension" },
    { name: "CHASSIS", key: "chassis" },
  ];

  return (
    <div className="w-[300px] bg-[#0a0a0a] border-l border-white/10 p-6 flex flex-col">
      
      <h2 className="text-white text-sm tracking-widest mb-8">
        FEATURE PARTS
      </h2>

      <div className="flex flex-col gap-6">
        {parts.map((part) => (
          <div
            key={part.key}
            onClick={() => setFocus(part.key)}
            className="flex justify-between items-center text-white/60 hover:text-cyan-400 cursor-pointer transition"
          >
            <span>{part.name}</span>
            <span>›</span>
          </div>
        ))}
      </div>

      <button className="mt-auto border border-cyan-400 text-cyan-400 py-3 mt-10 text-xs tracking-widest hover:bg-cyan-400 hover:text-black transition">
        EXPORT CONFIGURATION
      </button>
    </div>
  );
}