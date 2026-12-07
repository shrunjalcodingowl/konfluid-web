import paper from "@/assets/industry-paper.jpg";
import metal from "@/assets/industry-metal.jpg";
import chemical from "@/assets/industry-chemical.jpg";
import oil from "@/assets/industry-oil.jpg";
import marine from "@/assets/industry-marine.jpg";
import dairy from "@/assets/industry-dairy.jpg";
import coating from "@/assets/industry-coating.jpg";
import water from "@/assets/industry-water.jpg";

export const SOLUTION_AREAS = [
  "Flow",
  "Pressure",
  "Level",
  "Lubrication",
  "Filtration",
  "Pneumatics",
  "Turbidity",
  "Consistency",
] as const;

export type SolutionArea = (typeof SOLUTION_AREAS)[number];

export type Industry = {
  id: string;
  name: string;
  image: string;
  alt: string;
  summary: string;
  focus: string;
  areas: SolutionArea[];
};

export const INDUSTRIES: Industry[] = [
  {
    id: "pulp-paper",
    name: "Pulp & Paper",
    image: paper,
    alt: "Paper mill production hall with large paper reels and drive-side machinery",
    summary:
      "Stock preparation and machine sections run continuously, so flow, consistency and lubricant delivery need to stay visible rather than be checked by exception.",
    focus:
      "Lubrication-related flow measurement is a documented KonFluid focus for paper mills.",
    areas: ["Flow", "Consistency", "Lubrication", "Pressure", "Level"],
  },
  {
    id: "metal-mining",
    name: "Metal & Mining",
    image: metal,
    alt: "Heavy metal processing plant with conveyors and rolling mill machinery",
    summary:
      "Abrasive dust, shock loads and vibration shorten component life, which makes dependable instrumentation and lubricant delivery important.",
    focus:
      "Lubrication-related flow measurement is a documented KonFluid focus for steel mills.",
    areas: ["Lubrication", "Flow", "Pressure", "Filtration"],
  },
  {
    id: "chemical-fertilizer",
    name: "Chemical & Fertilizer",
    image: chemical,
    alt: "Chemical and fertilizer plant with reactor vessels and process pipework",
    summary:
      "Aggressive media and tight operating windows make the choice of wetted materials and measurement range as important as the instrument itself.",
    focus: "Measurement selected around media compatibility and process safety practice.",
    areas: ["Flow", "Pressure", "Level", "Filtration"],
  },
  {
    id: "oil-energy",
    name: "Oil & Energy",
    image: oil,
    alt: "Oil refinery distillation columns illuminated at dusk",
    summary:
      "Utility, transfer and auxiliary systems carry the plant between primary process steps, and each needs dependable flow and pressure indication.",
    focus: "Instrumentation for utility, transfer and auxiliary duties across energy facilities.",
    areas: ["Flow", "Pressure", "Level", "Lubrication"],
  },
  {
    id: "marine",
    name: "Marine",
    image: marine,
    alt: "Marine engine room with pumps, pipework and gauges",
    summary:
      "Engine rooms give little space and little access time, so compact, serviceable components matter as much as the measurement they provide.",
    focus: "Compact instrumentation and components for shipboard systems.",
    areas: ["Flow", "Pressure", "Lubrication", "Filtration"],
  },
  {
    id: "dairy-food",
    name: "Dairy, Food & Beverages",
    image: dairy,
    alt: "Stainless steel dairy processing plant with hygienic tanks and pipework",
    summary:
      "Production lines operate under hygiene and traceability expectations, and clean utilities need to be measured with the same care as product streams.",
    focus: "Instrumentation selected with hygiene in mind, plus clean utility measurement.",
    areas: ["Flow", "Level", "Pressure", "Pneumatics"],
  },
  {
    id: "painting-coating",
    name: "Painting & Coating",
    image: coating,
    alt: "Automated robotic paint and coating line inside a finishing booth",
    summary:
      "Finish quality follows air quality and stable actuation, which puts air preparation, filtration and pneumatic components on the critical path.",
    focus: "Air preparation, filtration and pneumatic components for finishing lines.",
    areas: ["Pneumatics", "Filtration", "Pressure", "Flow"],
  },
  {
    id: "water-wastewater",
    name: "Water & Wastewater",
    image: water,
    alt: "Aerial view of a water treatment plant with circular clarifiers",
    summary:
      "Treatment stages, dosing lines and distribution networks are judged on what is measured, from throughput and tank level to the clarity of the water itself.",
    focus: "Flow, level and turbidity monitoring across treatment and distribution.",
    areas: ["Flow", "Level", "Turbidity", "Pressure"],
  },
];
