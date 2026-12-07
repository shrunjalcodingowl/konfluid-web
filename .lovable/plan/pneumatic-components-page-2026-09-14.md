# Pneumatic Components Page

## Goal
Build only `/pneumatic-components` as a premium, technically credible CKD pneumatic portfolio page that fits the approved KonFluid website and remains strictly within the supplied brochure terminology.

## What I’ll Build
- Add a dedicated industrial automation hero with pneumatic motion imagery, schematic air-flow details, and the existing enquiry/explorer actions.
- Add a concise portfolio overview that organizes the ten documented categories without turning the page into a catalogue grid.
- Build a data-driven component explorer:
  - Desktop: compact category rail with a large changing visual/content panel.
  - Mobile/tablet: accessible accordion with one expanded category at a time to control page length.
- Add focused editorial sections for:
  - Pneumatic Cylinders & Valves, including the conceptual path `Air Supply → Valve Control → Pneumatic Actuation → Machine Movement`.
  - Vacuum Components, Vacuum System Components, Absodex, and Auxiliary Components.
  - Clean Room Specification, High Purity Gas Control System, and Electric Actuator.
- Add an interactive requirement guide mapping each stated need only to its documented category.
- Add a concise “Why KonFluid” section and closing enquiry call-to-action.
- Update the existing Products & Solutions navigation entry to point to the new page.

## Visual Direction
- Reuse KonFluid’s exact semantic color tokens, #235CA6 brand role, Archivo/IBM Plex typography, square industrial cards, technical grids, restrained reveal motion, shared header/footer, WhatsApp, and back-to-top controls.
- Generate a cohesive pneumatic automation hero and supporting industrial images. Images will remain conceptual and carry no labels, model numbers, or implied specifications.
- Use technical line diagrams and air-flow paths as explanatory visuals, not claims about supplied system configurations.

## Content Guardrails
- Use only: Pneumatic Cylinders, Pneumatic Valves, Pneumatic Components, Vacuum Components, Auxiliary Components, General Purpose Valve, Index Units, Absodex, Vacuum System Components, Clean Room Specification, High Purity Gas Control System, and Electric Actuator.
- Keep descriptions category-level and concise.
- Do not add specifications, certifications, classifications, performance data, industry approvals, series numbers, or stronger CKD commercial claims.

## Technical Details
- Create a single typed data source for categories and requirement mappings.
- Create modular page sections under the existing component structure and a matching TanStack route.
- Add route-specific title, description, canonical, Open Graph/Twitter metadata, and CollectionPage structured data.
- Preserve reduced-motion behavior, semantic headings, meaningful image alt text, keyboard focus, touch targets, and pointer states.

## Verification
- Check type/build diagnostics and all images/links.
- Exercise desktop selector, keyboard focus switching, mobile accordion, requirement guide, navigation, CTAs, WhatsApp, and back-to-top.
- Review 360, 375, 390, 414, 768, 834, 1024, 1280, and 1440px widths for overflow, clipping, spacing, readability, and interaction usability.
- Fix findings, then run one final end-to-end pass before presenting the result.
