import rotameter from "@/assets/flow-rotameter.jpg";
import metalTube from "@/assets/flow-metal-tube.jpg";
import sightGlass from "@/assets/flow-sight-glass.jpg";
import glassTube from "@/assets/flow-glass-tube.jpg";
import lubrication from "@/assets/flow-lubrication.jpg";
import sealingWater from "@/assets/flow-sealing-water.jpg";

/**
 * Flow measurement categories and their attributes.
 * Every `features` entry is limited to what the KonFluid company material
 * states for that specific category — features are never shared across
 * categories by assumption.
 */
export type FlowCategory = {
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

export const FLOW_CATEGORIES: readonly FlowCategory[] = [
  {
    id: "variable-area",
    name: "Variable Area Flow Meters — Rotameters",
    shortName: "Variable Area Rotameters",
    kicker: "Acrylic & plastic body",
    summary:
      "Acrylic and plastic body rotameters for gas and liquid duties, available with regulation, control and signal options.",
    media: rotameter,
    alt: "Acrylic body variable area rotameter flow meter with graduated scale and control valve",
    features: [
      "Acrylic & plastic body",
      "For gases & liquids",
      "Constant flow regulators",
      "Flow control valve & switch",
      "Smart flow meters",
      "4–20 mA",
      "ATEX",
    ],
    context: ["Reliable and long-lasting construction"],
  },
  {
    id: "metal-tube",
    name: "Metal Tube Flow Meters",
    shortName: "Metal Tube Flow Meters",
    kicker: "Metal tube construction",
    summary:
      "Metal tube variable area meters covering gas, liquid and oil duties, with regulation, switching and signal output options.",
    media: metalTube,
    alt: "Stainless steel metal tube variable area flow meter with dial indicator and flanged connections",
    features: [
      "For gases, liquids & oil",
      "Constant flow regulator",
      "Switch",
      "4–20 mA",
      "ATEX",
    ],
    context: [],
  },
  {
    id: "sight-glass",
    name: "Sight Glass Flow Indicators",
    shortName: "Sight Glass Indicators",
    kicker: "Visual flow indication",
    summary:
      "Direct visual confirmation that flow is present, in the indicator formats documented in the KonFluid portfolio.",
    media: sightGlass,
    alt: "Industrial sight glass flow indicator with round window and internal spinner",
    features: ["Rising ball type", "Spinner type", "Double window sight glass"],
    context: [],
  },
  {
    id: "glass-tube",
    name: "Glass Tube Variable Area Flow Meters",
    shortName: "Glass Tube Flow Meters",
    kicker: "Glass tube construction",
    summary:
      "Glass tube variable area meters for gas, liquid and chlorine duties, with control, switching and calibration options.",
    media: glassTube,
    alt: "Glass tube variable area flow meter with metal end fittings and control valve",
    features: [
      "Glass tube",
      "For gases, liquids & chlorine",
      "Flow control valve",
      "Switch",
      "4–20 mA",
      "Calibration cylinder",
    ],
    context: [],
  },
  {
    id: "lubrication",
    name: "Lubrication / Hydraulic Oil Flow Meters",
    shortName: "Lubrication & Oil Flow Meters",
    kicker: "Oil flow monitoring",
    summary:
      "Oil flow measurement for bearing and gearbox lubrication, including multi-tube, oval gear and high-pressure formats.",
    media: lubrication,
    alt: "Multi-tube lubrication oil flow meter panel with parallel graduated flow tubes on a metal manifold",
    features: [
      "Multi-tube rotameters",
      "Low flow alarm",
      "Oval gear flow meters",
      "High pressure oil flow meters",
    ],
    context: ["Lubrication of bearings & gearboxes", "Paper mills", "Steel mills"],
  },
  {
    id: "sealing-water",
    name: "Sealing Water Flow Meters for Mechanical Seals",
    shortName: "Sealing Water Flow Meters",
    kicker: "Mechanical seal protection",
    summary:
      "Compact units for sealing water flow monitoring and control on pumps with single and double mechanical seals.",
    media: sealingWater,
    alt: "Compact sealing water flow monitoring unit with flow indicator, control valve and pressure gauge",
    features: [
      "Flow indicator",
      "Flow control",
      "Flow switch",
      "Pressure gauge",
      "Pressure adjustment",
      "SMART SLM with 4–20 mA for flow & pressure",
    ],
    context: [
      "Sealing water monitoring & control for pumps",
      "Single & double mechanical seals",
    ],
  },
] as const;

/** Application themes, each traceable to a documented category. */
export const FLOW_APPLICATIONS = [
  {
    title: "Gases & Liquids",
    body: "General gas and liquid duties covered by the variable area and metal tube meter formats.",
    from: ["Variable Area Rotameters", "Metal Tube Flow Meters"],
  },
  {
    title: "Oil & Hydraulic",
    body: "Oil duties addressed by the metal tube meters and the lubrication / hydraulic oil range.",
    from: ["Metal Tube Flow Meters", "Lubrication & Oil Flow Meters"],
  },
  {
    title: "Lubrication Monitoring",
    body: "Bearing and gearbox lubrication flow monitoring, including low flow alarm arrangements.",
    from: ["Lubrication & Oil Flow Meters"],
  },
  {
    title: "Sealing Water",
    body: "Sealing water flow monitoring and control for pumps with single and double mechanical seals.",
    from: ["Sealing Water Flow Meters"],
  },
  {
    title: "Flow Indication",
    body: "Straightforward visual confirmation of flow using rising ball, spinner or double window indicators.",
    from: ["Sight Glass Indicators"],
  },
  {
    title: "Chlorine",
    body: "Chlorine duty documented for the glass tube variable area flow meter format.",
    from: ["Glass Tube Flow Meters"],
  },
] as const;

/** Technical options, each listed with the categories that document them. */
export const FLOW_FEATURES = [
  { label: "4–20 mA output", ids: ["variable-area", "metal-tube", "glass-tube", "sealing-water"] },
  { label: "Flow control valve", ids: ["variable-area", "glass-tube", "sealing-water"] },
  { label: "Flow switch", ids: ["variable-area", "metal-tube", "glass-tube", "sealing-water"] },
  { label: "Constant flow regulation", ids: ["variable-area", "metal-tube"] },
  { label: "Smart flow measurement", ids: ["variable-area", "sealing-water"] },
  { label: "Low flow alarm", ids: ["lubrication"] },
  { label: "High pressure oil measurement", ids: ["lubrication"] },
  { label: "Sight glass indication", ids: ["sight-glass"] },
  { label: "Pressure monitoring", ids: ["sealing-water"] },
  { label: "ATEX", ids: ["variable-area", "metal-tube"] },
  { label: "Calibration cylinder", ids: ["glass-tube"] },
] as const;
