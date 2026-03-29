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
    name: "Exedy",
    logo: "AT", // Using initials instead of image path for now
    tier: "Platinum",
    description: "",
    website: "https://example.com/aerotech",
    instagram: "https://instagram.com/aerotech",
    linkedin: "https://linkedin.com/company/aerotech",
    slug: "aerotech-dynamics",
  },
  
  // Gold Sponsors (2)
  {
    name: "Cooper Elevators",
    logo: "CE",
    tier: "Gold",
    description: "Leading manufacturers of high-density lithium-ion cells, Voltaic Cells provides the raw energy that runs our powertrain. Their rigorous testing standards perfectly complement our aggressive performance demands.",
    website: "https://example.com/voltaic",
    instagram: "https://instagram.com/voltaic",
    linkedin: "https://linkedin.com/company/voltaic",
    slug: "voltaic-cells",
  },
  {
    name: "Delhivery",
    logo: "DV",
    tier: "Gold",
    description: "Specialists in 5-axis CNC machining. They turn our CAD models into reality, crafting lightweight, structural aluminum parts that withstand extreme torsional loads during cornering.",
    website: "https://example.com/delhivery",
    instagram: "https://instagram.com/delhivery",
    linkedin: "https://linkedin.com/company/delhivery",
    slug: "precision-machining",
  },
  
  // Silver Sponsors (4)
  { name: "Barrel Exhaust", logo: "NE", tier: "Silver", description: "Providing bespoke wiring harnesses and high-grade connectors.", website: "#", instagram: "#", linkedin: "#", slug: "nexus-electronics" },
  { name: "BMC Air Filters", logo: "AS", tier: "Silver", description: "State-of-the-art driver-in-the-loop simulator hardware.", website: "#", instagram: "#", linkedin: "#", slug: "apex-simulators" },
  { name: "Flauta Customs", logo: "CW", tier: "Silver", description: "Supplying pre-preg carbon fiber for our monocoque chassis.", website: "#", instagram: "#", linkedin: "#", slug: "carbon-weave" },
  { name: "Motul", logo: "VT", tier: "Silver", description: "Custom slick compounds engineered for our dynamic requirements.", website: "#", instagram: "#", linkedin: "#", slug: "velocity-tires" },
  
  // Bronze Sponsors (11)
  { name: "Rapid Harness", logo: "BF", tier: "Bronze", description: "Titanium and steel fasteners.", website: "#", instagram: "#", linkedin: "#", slug: "bolt-fasteners" },
  { name: "IPG", logo: "FD", tier: "Bronze", description: "Cooling systems.", website: "#", instagram: "#", linkedin: "#", slug: "flow-dynamics" },
  { name: "Marc Traders", logo: "IS", tier: "Bronze", description: "Marc Traders supplies a wide range of industrial materials and components used across engineering and fabrication projects. Their support ensured we had access to required materials without delays.", website: "#", instagram: "#", linkedin: "#", slug: "inertia-sensors" },
  { name: "Trupthi", logo: "ML", tier: "Bronze", description: "Performance lubricants.", website: "#", instagram: "#", linkedin: "#", slug: "mech-lubes" },
  { name: "Starya", logo: "BM", tier: "Bronze", description: "Calipers & pads.", website: "#", instagram: "#", linkedin: "#", slug: "brake-master" },
  { name: "Altair", logo: "TS", tier: "Bronze", description: "Calibration tools.", website: "#", instagram: "#", linkedin: "#", slug: "torque-specs" },
  { name: "Solidworks", logo: "VM", tier: "Bronze", description: "High-voltage testing equipment.", website: "#", instagram: "#", linkedin: "#", slug: "volt-meters" },
  { name: "Math Works", logo: "GT", tier: "Bronze", description: "Steering wheel wraps.", website: "#", instagram: "#", linkedin: "#", slug: "grip-tape" },
  { name: "ASAP Motorsports", logo: "CS", tier: "Bronze", description: "Visor and telemetry screens.", website: "#", instagram: "#", linkedin: "#", slug: "clear-sight" },
  { name: "Prodigy Customs", logo: "AT", tier: "Bronze", description: "High-speed surface tapes.", website: "#", instagram: "#", linkedin: "#", slug: "aero-tape" },
  { name: "Track Prints", logo: "TP", tier: "Bronze", description: "Livery printing.", website: "#", instagram: "#", linkedin: "#", slug: "track-prints" },
];
