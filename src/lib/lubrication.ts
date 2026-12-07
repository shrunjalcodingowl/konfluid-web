import autoGrease from "@/assets/lube-auto-grease.jpg";
import progressive from "@/assets/lube-progressive.jpg";
import oilFlow from "@/assets/lube-oil-flow.jpg";
import greasePump from "@/assets/lube-grease-pump.jpg";
import breather from "@/assets/lube-breather.jpg";

/**
 * Lubrication solution groups.
 * Every feature listed below is limited to what the KonFluid company material
 * documents for that specific solution — nothing is carried across groups.
 */
export type LubeSolution = {
  id: string;
  name: string;
  shortName: string;
  kicker: string;
  summary: string;
  media: string;
  alt: string;
  features: readonly string[];
  context: readonly string[];
};

export const LUBE_SOLUTIONS: readonly LubeSolution[] = [
  {
    id: "auto-grease",
    name: "Automatic Grease Lubricators",
    shortName: "Automatic Grease Lubricators",
    kicker: "Electro-chemical & electro-mechanical",
    summary:
      "Automatic lubricators that dispense grease at regular intervals, including at lubrication points that are difficult to reach during normal operation.",
    media: autoGrease,
    alt: "Automatic single-point grease lubricator with a transparent grease reservoir mounted on a machine bearing housing",
    features: [
      "Electro-Chemical type",
      "Electro-Mechanical type",
      "Dispensing grease at regular intervals",
      "Suitable for difficult lubrication points",
      "Helps avoid under and over lubrication",
      "Single-point lubrication",
      "Multi-point lubrication",
      "PLC-controlled units",
      "Distributors and accessories",
    ],
    context: ["Automatic lubrication"],
  },
  {
    id: "grease-systems",
    name: "Progressive & Dual Line Grease Lubrication",
    shortName: "Progressive & Dual Line",
    kicker: "Grease distribution systems",
    summary:
      "Grease lubrication systems in progressive and dual line configurations for distributing grease across machinery lubrication points.",
    media: progressive,
    alt: "Progressive grease lubrication distributor block with steel outlet tubes routed to machinery lubrication points",
    features: ["Progressive Grease Lubrication", "Dual Line Grease Lubrication"],
    context: ["Grease lubrication"],
  },
  {
    id: "oil-flow",
    name: "Lubrication / Hydraulic Oil Flow Meters",
    shortName: "Oil Flow Meters",
    kicker: "Lubrication & hydraulic oil flow",
    summary:
      "Flow meters for lubrication and hydraulic oil duties, used where oil flow to bearings and gearboxes needs to be indicated and monitored.",
    media: oilFlow,
    alt: "Bank of multi-tube rotameters monitoring lubrication oil flow lines on a machine panel in a paper mill",
    features: [
      "Lubrication of bearings & gearboxes",
      "Paper mills and steel mills",
      "Multi-tube rotameters with low flow alarm",
      "Oval Gear Flow Meters",
      "Oval Gear Flow Meters show correct flow irrespective of temperature",
      "High pressure oil flow meters",
    ],
    context: ["Flow monitoring"],
  },
  {
    id: "grease-pumps",
    name: "Grease Pumps & Grease Flow Meters",
    shortName: "Grease Pumps & Flow Meters",
    kicker: "Delivery & monitoring",
    summary:
      "Grease pumps for delivering grease into a lubrication system, together with grease flow meters for monitoring the grease being delivered.",
    media: greasePump,
    alt: "Electric grease pump unit with reservoir and an inline grease flow meter on a steel lubrication line",
    features: ["Grease Pumps", "Grease Flow Meters"],
    context: ["Grease lubrication", "Flow monitoring"],
  },
  {
    id: "breathers",
    name: "Desiccant Breathers",
    shortName: "Desiccant Breathers",
    kicker: "Oil tank support",
    summary:
      "Desiccant breathers for oil tanks, offered as a supporting component within KonFluid's lubrication and oil management portfolio.",
    media: breather,
    alt: "Desiccant breather cartridge with visible desiccant beads mounted on the top of an industrial oil tank",
    features: ["Desiccant Breathers for oil tanks"],
    context: ["Oil management"],
  },
];

/** Requirement-led routing to a documented lubrication solution. */
export const LUBE_REQUIREMENTS: readonly {
  requirement: string;
  answer: string;
  target: string;
}[] = [
  {
    requirement: "Difficult lubrication points",
    answer: "Automatic Grease Lubricators",
    target: "auto-grease",
  },
  {
    requirement: "Grease dispensing at regular intervals",
    answer: "Automatic Grease Lubricators",
    target: "auto-grease",
  },
  {
    requirement: "Single-point lubrication",
    answer: "Single-point automatic grease lubricator",
    target: "auto-grease",
  },
  {
    requirement: "Multi-point lubrication",
    answer: "Multi-point automatic grease lubrication",
    target: "auto-grease",
  },
  {
    requirement: "PLC-controlled lubrication",
    answer: "PLC-controlled lubrication units",
    target: "auto-grease",
  },
  {
    requirement: "Avoiding under or over lubrication",
    answer: "Automatic Grease Lubricators",
    target: "auto-grease",
  },
  {
    requirement: "Progressive grease distribution",
    answer: "Progressive Grease Lubrication",
    target: "grease-systems",
  },
  {
    requirement: "Dual-line grease distribution",
    answer: "Dual Line Grease Lubrication",
    target: "grease-systems",
  },
  {
    requirement: "Bearing and gearbox lubrication monitoring",
    answer: "Lubrication oil flow meters",
    target: "oil-flow",
  },
  {
    requirement: "Low flow monitoring on lubrication lines",
    answer: "Multi-tube rotameters with low flow alarm",
    target: "oil-flow",
  },
  {
    requirement: "High pressure oil flow",
    answer: "High pressure oil flow meters",
    target: "oil-flow",
  },
  {
    requirement: "Flow indication unaffected by oil temperature",
    answer: "Oval Gear Flow Meters",
    target: "oil-flow",
  },
  {
    requirement: "Delivering grease into a lubrication system",
    answer: "Grease Pumps",
    target: "grease-pumps",
  },
  {
    requirement: "Monitoring grease being delivered",
    answer: "Grease Flow Meters",
    target: "grease-pumps",
  },
  {
    requirement: "Oil tank support component",
    answer: "Desiccant Breathers for oil tanks",
    target: "breathers",
  },
];
