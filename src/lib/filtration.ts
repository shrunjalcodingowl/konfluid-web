import oilMist from "@/assets/filt-oil-mist.jpg";
import coalescing from "@/assets/filt-coalescing.jpg";

/**
 * Filtration solution groups.
 * Every capability below is limited to what the KonFluid company material
 * documents for that specific solution. The 0.01 micron figure belongs only to
 * the oil mist separator and is never carried across to other products.
 */
export type FiltSolution = {
  id: string;
  name: string;
  shortName: string;
  kicker: string;
  summary: string;
  media: string;
  alt: string;
  applications: readonly string[];
  capabilities: readonly string[];
};

export const FILT_SOLUTIONS: readonly FiltSolution[] = [
  {
    id: "oil-mist",
    name: "Oil Mist Separators",
    shortName: "Oil Mist Separators",
    kicker: "For lube oil units",
    summary:
      "Oil mist separators for lube oil units, handling the oil mist that forms above the lubrication oil system.",
    media: oilMist,
    alt: "Stainless steel oil mist separator mounted on a lubrication oil tank with fine vapour rising from the vent",
    applications: ["Lube Oil Units"],
    capabilities: ["Removal of mist by 0.01 micron"],
  },
  {
    id: "coalescing",
    name: "Coalescing Filters",
    shortName: "Coalescing Filters",
    kicker: "Liquid or gas filtration",
    summary:
      "Coalescing filters supplied for liquid filtration and for gas filtration duties within industrial process systems.",
    media: coalescing,
    alt: "Row of stainless steel coalescing filter housings installed inline on process piping in an industrial plant",
    applications: ["Liquid filtration", "Gas filtration"],
    capabilities: ["For Liquid Filtration", "For Gas Filtration"],
  },
];

/** Requirement-led routing, using only documented relationships. */
export const FILT_REQUIREMENTS: readonly {
  requirement: string;
  answer: string;
  target: string;
}[] = [
  {
    requirement: "Oil mist separation in lube oil units",
    answer: "Oil Mist Separator",
    target: "oil-mist",
  },
  {
    requirement: "Liquid filtration",
    answer: "Coalescing Filter",
    target: "coalescing",
  },
  {
    requirement: "Gas filtration",
    answer: "Coalescing Filter",
    target: "coalescing",
  },
];
