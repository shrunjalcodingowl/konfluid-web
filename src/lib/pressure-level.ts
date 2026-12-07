import pressureTransmitter from "@/assets/pl-pressure-transmitter.jpg";
import levelFloat from "@/assets/pl-level-float.jpg";
import pasveValve from "@/assets/pl-pasve-valve.jpg";

/**
 * Pressure & Level solution groups.
 * Every entry is limited to what the KonFluid company material states for
 * that specific solution — nothing is shared across groups by assumption.
 */
export type PlSolution = {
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

export const PL_SOLUTIONS: readonly PlSolution[] = [
  {
    id: "pressure-transmitter",
    name: "Pressure Transmitter, Flush Diaphragm",
    shortName: "Pressure Transmitter",
    kicker: "Flush diaphragm",
    summary:
      "A flush diaphragm pressure transmitter built around a modular structure, with each individual sensor calibrated, temperature compensated and tuned.",
    media: pressureTransmitter,
    alt: "Flush diaphragm pressure transmitter mounted on a stainless steel process line",
    features: [
      "Accuracy ±0.05%",
      "Pressure ranges 0…1.4 kPa to 100 MPa",
      "Durable design that requires no routine service",
      "Modular structure",
      "Wide range of materials and coatings",
      "Calibration of each individual sensor",
      "Temperature compensation",
      "Tuning of each individual sensor",
    ],
    context: ["Pressure measurement"],
  },
  {
    id: "level-float",
    name: "Level Float Switch & Sensor",
    shortName: "Level Float Switch & Sensor",
    kicker: "Float type level detection",
    summary:
      "Float type level switches and sensors for tank top and side mounting, configurable through float material, output and temperature version.",
    media: levelFloat,
    alt: "Tank top mounted float level switch on a stainless steel process tank",
    features: [
      "Tank top mounted",
      "Side mounted",
      "SS, PVC, Rubber and Ti floats",
      "High quality reed switch",
      "High temperature version",
      "Switch output",
      "Analog output",
      "Customized models",
    ],
    context: ["Level measurement"],
  },
  {
    id: "pasve",
    name: "PASVE Service & Mounting Valve",
    shortName: "PASVE Service & Mounting Valve",
    kicker: "Service, isolation & access",
    summary:
      "A service and mounting valve for instrumentation, allowing sensors to be disconnected safely without stopping the process or draining the tank.",
    media: pasveValve,
    alt: "Stainless steel service and mounting valve assembly on a tank nozzle with a sensor attached",
    features: [
      "Service and mounting valve for PT, LT & pH sensors",
      "Isolation valve for DN80 pressure transmitter",
      "Designed for worker safety",
      "Safe disconnection of sensors",
      "Service without stopping the process",
      "Service without draining the tank",
    ],
    context: ["Process access"],
  },
];

/** Requirement-led routing to a documented solution group. */
export const PL_REQUIREMENTS: readonly {
  requirement: string;
  answer: string;
  target: string;
}[] = [
  {
    requirement: "Pressure measurement in a process line",
    answer: "Flush Diaphragm Pressure Transmitter",
    target: "pressure-transmitter",
  },
  {
    requirement: "Tank level detection",
    answer: "Level Float Switch & Sensor",
    target: "level-float",
  },
  {
    requirement: "Top mounted level monitoring",
    answer: "Tank top mounted float switch and sensor",
    target: "level-float",
  },
  {
    requirement: "Side mounted level monitoring",
    answer: "Side mounted float switch & sensor",
    target: "level-float",
  },
  {
    requirement: "High temperature level requirement",
    answer: "High temperature float version",
    target: "level-float",
  },
  {
    requirement: "Switch or analog output requirement",
    answer: "Level Float Switch & Sensor with switch or analog output",
    target: "level-float",
  },
  {
    requirement: "Instrument isolation or service requirement",
    answer: "PASVE service & mounting valve",
    target: "pasve",
  },
  {
    requirement: "Pressure transmitter isolation",
    answer: "PASVE isolation valve for DN80 pressure transmitter",
    target: "pasve",
  },
];
