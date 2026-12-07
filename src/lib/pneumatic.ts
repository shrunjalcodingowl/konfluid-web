import motionImage from "@/assets/pneu-motion.jpg";
import vacuumImage from "@/assets/pneu-vacuum.jpg";
import specializedImage from "@/assets/pneu-specialized.jpg";

export type PneumaticCategory = {
  id: string;
  name: string;
  shortName: string;
  family: string;
  role: string;
  summary: string;
  media: string;
  alt: string;
  related: readonly string[];
};

export const PNEUMATIC_CATEGORIES: readonly PneumaticCategory[] = [
  {
    id: "cylinders",
    name: "Pneumatic Cylinders",
    shortName: "Cylinders",
    family: "Motion",
    role: "Pneumatic motion",
    summary: "Pneumatic cylinders within the CKD component portfolio for pneumatic motion in industrial automation.",
    media: motionImage,
    alt: "Pneumatic cylinder and valve assembly installed on modern automation equipment",
    related: ["Pneumatic Valves", "Auxiliary Components"],
  },
  {
    id: "pneumatic-valves",
    name: "Pneumatic Valves",
    shortName: "Pneumatic Valves",
    family: "Control",
    role: "Pneumatic control",
    summary: "Pneumatic valves within the documented CKD offering for pneumatic control requirements.",
    media: motionImage,
    alt: "Pneumatic valve manifold connected to an industrial cylinder",
    related: ["Pneumatic Cylinders", "Auxiliary Components"],
  },
  {
    id: "vacuum-components",
    name: "Vacuum Components",
    shortName: "Vacuum Components",
    family: "Vacuum",
    role: "Vacuum requirements",
    summary: "Vacuum components presented as a dedicated part of the CKD pneumatic component portfolio.",
    media: vacuumImage,
    alt: "Vacuum components with suction cups integrated into industrial automation",
    related: ["Vacuum System Components", "Auxiliary Components"],
  },
  {
    id: "auxiliary-components",
    name: "Auxiliary Components",
    shortName: "Auxiliary Components",
    family: "Supporting components",
    role: "Supporting pneumatic requirements",
    summary: "Auxiliary components supporting the broader documented pneumatic component offering.",
    media: vacuumImage,
    alt: "Supporting pneumatic and vacuum hardware on an automated machine",
    related: ["Pneumatic Cylinders", "Pneumatic Valves"],
  },
  {
    id: "general-purpose-valve",
    name: "General Purpose Valve",
    shortName: "General Purpose Valve",
    family: "Valve portfolio",
    role: "General-purpose valve requirements",
    summary: "General purpose valve products represented as a distinct category within the CKD portfolio.",
    media: motionImage,
    alt: "Industrial valve components arranged within a clean automation assembly",
    related: ["Pneumatic Valves", "Auxiliary Components"],
  },
  {
    id: "index-units",
    name: "Index Units",
    shortName: "Index Units",
    family: "Indexing",
    role: "Indexing requirements",
    summary: "Index units included in the documented CKD component range for indexing requirements.",
    media: motionImage,
    alt: "Precision actuator and motion assembly in an automated manufacturing line",
    related: ["Pneumatic Cylinders", "Electric Actuator"],
  },
  {
    id: "absodex-vacuum-systems",
    name: "Absodex / Vacuum System Components",
    shortName: "Absodex / Vacuum Systems",
    family: "System components",
    role: "Absodex and vacuum system requirements",
    summary: "Absodex and Vacuum System Components are identified within the broader CKD component offering.",
    media: vacuumImage,
    alt: "Integrated vacuum and precision motion components on industrial machinery",
    related: ["Vacuum Components", "Index Units"],
  },
  {
    id: "clean-room",
    name: "Clean Room Specification",
    shortName: "Clean Room Specification",
    family: "Specialized environment",
    role: "Clean-room-oriented requirements",
    summary: "Clean Room Specification is presented as a dedicated category within the documented pneumatic component portfolio.",
    media: specializedImage,
    alt: "Clean industrial automation equipment with precise pneumatic and control components",
    related: ["High Purity Gas Control System", "Electric Actuator"],
  },
  {
    id: "high-purity-gas",
    name: "High Purity Gas Control System",
    shortName: "High Purity Gas Control",
    family: "Specialized gas control",
    role: "High-purity gas control requirements",
    summary: "High Purity Gas Control System is included as a specialized gas-control category in the CKD offering.",
    media: specializedImage,
    alt: "Stainless steel gas-control components integrated into clean industrial equipment",
    related: ["Clean Room Specification", "General Purpose Valve"],
  },
  {
    id: "electric-actuator",
    name: "Electric Actuator",
    shortName: "Electric Actuator",
    family: "Electric motion",
    role: "Electric actuation requirements",
    summary: "Electric actuators extend the documented component portfolio beyond pneumatic actuation.",
    media: specializedImage,
    alt: "Electric actuator installed beside precise industrial process equipment",
    related: ["Pneumatic Cylinders", "Index Units"],
  },
] as const;

export const PNEUMATIC_REQUIREMENTS = PNEUMATIC_CATEGORIES.map((category) => ({
  requirement: category.role,
  answer: category.name,
  target: category.id,
}));