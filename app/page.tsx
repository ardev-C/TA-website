"use client";

import Image from "next/image";

// --- Mentor Data Types ---
interface Mentor {
  name: string;
  role: string;
  description: string;
  image: string;
}

// --- Advisor & Mentor Data ---
const facultyAdvisor: Mentor = {
  name: "MANJUNATH HN",
  role: "FACULTY ADVISOR",
  description:
    "Leads chassis architecture and structural design with a focus on rigidity, weight balance, and manufacturability.",
  image: "/images/mentor_mhn.png",
};

const mentors: Mentor[] = [
  {
    name: "SHANTANU MADAVAN",
    role: "FORMER TEAM CAPTAIN",
    description:
      "Directs overall vehicle strategy and cross-departmental engineering integration.",
    image: "/images/mentor_shantanu.png",
  },
  {
    name: "ADITYA PARTHIBAN",
    role: "FORMER TEAM MANAGER",
    description:
      "Oversees logistics, resource procurement, and institutional sponsorship relations.",
    image: "/images/mentor_ap.png",
  },
  {
    name: "NAVEEN M",
    role: "FORMER CHIEF ENGINEER",
    description:
      "Technical lead for powertrain performance and high-speed vehicle dynamics.",
    image: "/images/mentor_naveen.png",
  },
  {
    name: "Akshaye Aron",
    role: "FORMER MARKETING HEAD",
    description:
      "Expertise in high-voltage battery systems and motor controller optimization.",
    image: "/images/mentor_aks.png",
  },
  {
    name: "SUDHARSHAN KM",
    role: "FORMER POWERTRAIN HEAD",
    description:
      "Specializes in data acquisition systems and low-voltage wiring harness design.",
    image: "/images/mentor_sudarshan.png",
  },
  {
    name: "AISHWARYA JOSHI",
    role: "COST REPORT MENTOR",
    description:
      "CFD lead focusing on drag reduction and high-downforce aerodynamic packaging.",
    image: "/images/mentor-4.png",
  },
];

function FeaturedMentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500 w-full max-w-4xl">
      <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
        <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border border-outline-variant/20 shrink-0">
          <Image
            src={mentor.image}
            fill
            alt={mentor.name}
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center text-center md:text-left">
          <p className="font-body text-primary-container tracking-widest uppercase text-[10px] mb-3 font-bold">
            {mentor.role}
          </p>
          <h4 className="font-display font-bold text-3xl md:text-5xl text-white uppercase tracking-tight">
            {mentor.name}
          </h4>
          <p className="font-body text-base text-on-surface-variant/80 leading-relaxed mt-5 max-w-2xl">
            {mentor.description}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
    </div>
  );
}

function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <div className="group bg-surface-container border border-outline-variant/10 p-1 relative overflow-hidden transition-all duration-500 h-full">
      <div className="flex flex-col items-center text-center sm:text-left p-8 h-full">
        <div className="relative w-36 h-36 rounded-full overflow-hidden border border-outline-variant/20 shrink-0 mb-6">
          <Image
            src={mentor.image}
            fill
            alt={mentor.name}
            className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
        </div>

        <p className="font-body text-primary-container tracking-widest uppercase text-[10px] mb-2 font-semibold">
          {mentor.role}
        </p>
        <h4 className="font-display font-bold text-xl text-white uppercase tracking-tight">
          {mentor.name}
        </h4>
        <p className="font-body text-sm text-on-surface-variant/70 leading-relaxed mt-4">
          {mentor.description}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary-container group-hover:w-full transition-all duration-500"></div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="pt-0 bg-black">
      {/* 1. Hero Section */}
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
            FORMULA STUDENT INDIA — 2026
          </p>
          <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-white tracking-tighter leading-none mb-8">
            BUILT TO BREAK
            <br />
            LIMITS
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="w-full md:w-auto px-10 py-4 bg-primary-container text-on-primary-container font-display font-bold tracking-widest text-lg hover:brightness-110 transition-all border border-primary-container">
              ENGINEERING SPECS
            </button>
            <button className="w-full md:w-auto px-10 py-4 border border-outline-variant text-white font-display font-bold tracking-widest text-lg hover:bg-white/5 transition-all">
              BROCHURE
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-10 hidden xl:block">
          <div className="flex items-center gap-4 text-outline-variant">
            <span className="font-body text-[10px] tracking-widest uppercase">
              LATERAL_G FORCE
            </span>
            <div className="w-32 h-[1px] bg-outline-variant/30 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-primary-container"></div>
            </div>
            <span className="font-display font-bold text-white text-xs">
              2.4 G
            </span>
          </div>
        </div>
      </section>

      {/* 3. About Section */}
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
                <span className="font-display font-black text-5xl text-white">
                  3
                </span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">
                  SEASONS COMPLETED
                </span>
              </div>
              <div className="md:border-l border-t md:border-t-0 border-primary-container/30 md:pl-8 pt-8 md:pt-0 flex flex-col gap-2">
                <span className="font-display font-black text-5xl text-white">
                  40+
                </span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">
                  ACTIVE MEMBERS
                </span>
              </div>
              <div className="md:border-l border-t md:border-t-0 border-primary-container/30 md:pl-8 pt-8 md:pt-0 flex flex-col gap-2">
                <span className="font-display font-black text-5xl text-white">
                  TOP 10
                </span>
                <span className="font-body text-primary-container tracking-widest uppercase text-xs">
                  NATIONAL RANKING
                </span>
              </div>
            </div>
            <p className="mt-12 text-on-surface-variant font-body leading-relaxed max-w-3xl text-lg">
              We are Arion Engineering Lab, a collective of visionaries,
              mechanics, and computational designers at the forefront of Formula
              Student India. Every component we machine is a testament to our
              pursuit of kinematic perfection.
            </p>
          </div>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision Section */}
      <section className="py-0 grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        <div className="relative p-12 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-outline-variant/20 overflow-hidden group">
          <span className="absolute top-0 right-0 font-display font-black text-[20rem] text-white/5 -translate-y-1/4 translate-x-1/4 select-none">
            01
          </span>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-primary-container mb-8"></div>
            <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-4 block">
              OUR MISSION
            </span>
            <h3 className="font-display font-bold text-4xl text-white mb-6 uppercase tracking-tight">
              PRECISION BEYOND
              <br />
              THE CHASSIS
            </h3>
            <p className="text-on-surface-variant max-w-md leading-relaxed font-body">
              To push the boundaries of automotive engineering through rigorous
              testing, computational fluid dynamics, and absolute discipline in
              the workshop.
            </p>
          </div>
        </div>

        <div className="relative p-12 lg:p-24 flex flex-col justify-center overflow-hidden group">
          <span className="absolute top-0 right-0 font-display font-black text-[20rem] text-white/5 -translate-y-1/4 translate-x-1/4 select-none">
            02
          </span>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-primary-container mb-8"></div>
            <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-4 block">
              OUR VISION
            </span>
            <h3 className="font-display font-bold text-4xl text-white mb-6 uppercase tracking-tight">
              DEFINING THE
              <br />
              ELECTRIC FUTURE
            </h3>
            <p className="text-on-surface-variant max-w-md leading-relaxed font-body">
              To evolve into a global leader in high-performance electric
              powertrains, setting new standards for efficiency and raw power
              delivery.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Mentors Section */}
      <section className="bg-surface-container-low py-24 border-t border-outline-variant/20">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center md:text-left">
            <span className="font-body text-primary-container tracking-widest uppercase text-xs mb-2 block">
              ADVISORY BOARD
            </span>
            <h2 className="font-display font-black text-5xl text-white uppercase tracking-tight">
              OUR MENTORS
            </h2>
          </div>

          <div className="flex justify-center mb-10">
            <FeaturedMentorCard mentor={facultyAdvisor} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {mentors.map((mentor, index) => (
              <MentorCard key={index} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}