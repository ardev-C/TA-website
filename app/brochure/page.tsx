import BrochureCard from "@/components/brochure_card";

export default function BrochurePage() {
  return (
    <section className="min-h-screen bg-black px-10 py-20">

      {/* HEADER */}
      <div className="mb-16">
        <p className="text-cyan-400 text-sm tracking-widest mb-2">
          VAULT ACCESS: DOCUMENTATION
        </p>

        <h1 className="text-6xl font-bold text-white leading-tight">
          ENGINEERING <br />
          <span className="text-cyan-400/30">RESOURCES</span>
        </h1>
      </div>

      {/* 👇 THIS IS YOUR CODE */}
      <div className="grid md:grid-cols-2 gap-10">

        <BrochureCard
  tag="TECHNICAL SPECS"
  title="FULL TELEMETRY"
  description="Comprehensive data logs from the latest shakedown..."
  type="tech"
  file="/pdfs/engineering.pdf"
/>

<BrochureCard
  tag="PARTNERSHIP KIT"
  title="SPONSORSHIP PACK"
  description="The definitive guide to Team Arion’s mission..."
  type="sponsor"
  stats={[
    { label: "EXPOSURE", value: "12M+" },
    { label: "REACH", value: "GLOBAL" },
  ]}
  file="/pdfs/sponsorship.pdf"
/>

      </div>

    </section>
  );
}