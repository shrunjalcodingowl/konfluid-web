/**
 * Technology partner ecosystem as presented in KonFluid's company material.
 * Only partner names are documented — no partnership terms, rankings or
 * product mappings are asserted anywhere in this file.
 */

export type Partner = {
  id: string;
  name: string;
  /** Short mark used for the typographic partner lockup. */
  mark: string;
};

export const PARTNERS: Partner[] = [
  { id: "kayflow", name: "Kayflow Instruments", mark: "Kayflow" },
  { id: "satron", name: "Satron Instruments", mark: "Satron" },
  { id: "mepb", name: "MEPB Industries", mark: "MEPB" },
  { id: "flow-mon", name: "Flow-Mon", mark: "Flow-Mon" },
  { id: "ckd", name: "CKD", mark: "CKD" },
  { id: "contec", name: "Contec", mark: "Contec" },
  { id: "jouka", name: "Jouka", mark: "Jouka" },
  { id: "rft-riko", name: "RFT Riko", mark: "RFT Riko" },
  { id: "gruetzner", name: "Gruetzner", mark: "Gruetzner" },
  { id: "assalub", name: "Assalub", mark: "Assalub" },
];

/** Solution areas documented in KonFluid's company material. */
export const SOLUTION_AREAS = [
  "Flow",
  "Pressure",
  "Level",
  "Lubrication",
  "Pneumatics",
  "Turbidity",
  "Consistency",
] as const;
