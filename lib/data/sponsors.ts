export type SponsorTier = "Platinum" | "Gold" | "Silver" | "Bronze";

export interface Sponsor {
  name: string;
  logo: string;
  tier: SponsorTier;
  description: string;
  website: string;
  instagram: string;
  linkedin: string;
  slug: string;
}

export const sponsors: Sponsor[] = [
  // Platinum Sponsor (1)
  {
    name: "AeroTech Dynamics",
    logo: "AT", // Using initials instead of image path for now
    tier: "Platinum",
    description: "AeroTech Dynamics is a pioneering force in aerospace and automotive aerodynamics. Our partnership ensures unprecedented downforce and minimal drag on the track, pushing the boundaries of what is possible in Formula Student engineering.",
    website: "https://example.com/aerotech",
    instagram: "https://instagram.com/aerotech",
    linkedin: "https://linkedin.com/company/aerotech",
    slug: "aerotech-dynamics",
  },
  
  // Gold Sponsors (2)
  {
    name: "Voltaic Cells",
    logo: "VC",
    tier: "Gold",
    description: "Leading manufacturers of high-density lithium-ion cells, Voltaic Cells provides the raw energy that runs our powertrain. Their rigorous testing standards perfectly complement our aggressive performance demands.",
    website: "https://example.com/voltaic",
    instagram: "https://instagram.com/voltaic",
    linkedin: "https://linkedin.com/company/voltaic",
    slug: "voltaic-cells",
  },
  {
    name: "Precision Machining Co",
    logo: "PMC",
    tier: "Gold",
    description: "Specialists in 5-axis CNC machining. They turn our CAD models into reality, crafting lightweight, structural aluminum parts that withstand extreme torsional loads during cornering.",
    website: "https://example.com/pmc",
    instagram: "https://instagram.com/pmc",
    linkedin: "https://linkedin.com/company/pmc",
    slug: "precision-machining",
  },
  
  // Silver Sponsors (4)
  { name: "Nexus Electronics", logo: "NE", tier: "Silver", description: "Providing bespoke wiring harnesses and high-grade connectors.", website: "#", instagram: "#", linkedin: "#", slug: "nexus-electronics" },
  { name: "Apex Simulators", logo: "AS", tier: "Silver", description: "State-of-the-art driver-in-the-loop simulator hardware.", website: "#", instagram: "#", linkedin: "#", slug: "apex-simulators" },
  { name: "Carbon Weave Ltd", logo: "CW", tier: "Silver", description: "Supplying pre-preg carbon fiber for our monocoque chassis.", website: "#", instagram: "#", linkedin: "#", slug: "carbon-weave" },
  { name: "Velocity Tires", logo: "VT", tier: "Silver", description: "Custom slick compounds engineered for our dynamic requirements.", website: "#", instagram: "#", linkedin: "#", slug: "velocity-tires" },
  
  // Bronze Sponsors (11)
  { name: "Bolt Fasteners", logo: "BF", tier: "Bronze", description: "Titanium and steel fasteners.", website: "#", instagram: "#", linkedin: "#", slug: "bolt-fasteners" },
  { name: "Flow Dynamics", logo: "FD", tier: "Bronze", description: "Cooling systems.", website: "#", instagram: "#", linkedin: "#", slug: "flow-dynamics" },
  { name: "Inertia Sensors", logo: "IS", tier: "Bronze", description: "IMU & GPS modules.", website: "#", instagram: "#", linkedin: "#", slug: "inertia-sensors" },
  { name: "Mech Lubes", logo: "ML", tier: "Bronze", description: "Performance lubricants.", website: "#", instagram: "#", linkedin: "#", slug: "mech-lubes" },
  { name: "Brake Master", logo: "BM", tier: "Bronze", description: "Calipers & pads.", website: "#", instagram: "#", linkedin: "#", slug: "brake-master" },
  { name: "Torque Specs", logo: "TS", tier: "Bronze", description: "Calibration tools.", website: "#", instagram: "#", linkedin: "#", slug: "torque-specs" },
  { name: "Volt Meters", logo: "VM", tier: "Bronze", description: "High-voltage testing equipment.", website: "#", instagram: "#", linkedin: "#", slug: "volt-meters" },
  { name: "Grip Tape Co", logo: "GT", tier: "Bronze", description: "Steering wheel wraps.", website: "#", instagram: "#", linkedin: "#", slug: "grip-tape" },
  { name: "Clear Sight", logo: "CS", tier: "Bronze", description: "Visor and telemetry screens.", website: "#", instagram: "#", linkedin: "#", slug: "clear-sight" },
  { name: "Aero Tape", logo: "AT", tier: "Bronze", description: "High-speed surface tapes.", website: "#", instagram: "#", linkedin: "#", slug: "aero-tape" },
  { name: "Track Prints", logo: "TP", tier: "Bronze", description: "Livery printing.", website: "#", instagram: "#", linkedin: "#", slug: "track-prints" },
];
