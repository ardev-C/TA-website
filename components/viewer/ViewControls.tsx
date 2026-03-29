"use client";

export default function ViewControls({ view, setView }: any) {
  const buttons = [
    { label: "360°", value: "360" },
    { label: "SIDE", value: "side" },
    { label: "TOP", value: "top" },
    { label: "FRONT", value: "front" },
  ];

  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-2">

      {buttons.map((btn) => (
        <button
          key={btn.value}
          onClick={() => setView(btn.value)}
          className={`px-4 py-2 text-xs font-semibold rounded-md transition ${
            view === btn.value
              ? "bg-cyan-400 text-black"
              : "text-white/60 hover:text-white"
          }`}
        >
          {btn.label}
        </button>
      ))}

    </div>
  );
}