import { SITE } from "@/lib/site";

export const VIEW = { width: 1440, height: 760 };
export const HORIZON = 452;

export const NAME = { x: 720, size: 424, tracking: -14 };
export const FIRST_NAME = { x: 548, y: 196, size: 72, tracking: -1.8 };

const VANISHING_X = 720;

export const FLOOR_GRID =
  Array.from({ length: 45 }, (_, index) => `M${VANISHING_X + (index - 22) * 26} ${HORIZON}L${VANISHING_X + (index - 22) * 200} ${VIEW.height}`).join("") +
  [463, 480, 508, 552, 622, 730].map((y) => `M0 ${y}H${VIEW.width}`).join("");

export const RULER = Array.from({ length: 129 }, (_, index) => `M${80 + index * 10} ${HORIZON}v${index % 5 ? -6 : -12}`).join("");

export const GUIDES = [
  { path: "M110 168H1330", opacity: 0.22, delay: 1 },
  { path: "M110 273H1330", opacity: 0.14, delay: 1.2 },
  { path: `M180 ${HORIZON}L560 72`, opacity: 0.18, delay: 1.3 },
  { path: `M1260 ${HORIZON}L880 72`, opacity: 0.18, delay: 1.4 },
  { path: `M196 ${HORIZON}V80`, opacity: 0.2, delay: 1.5 },
  { path: `M1244 ${HORIZON}V80`, opacity: 0.2, delay: 1.6 },
  { path: `M330 ${HORIZON}A390 390 0 0 1 1110 ${HORIZON}`, opacity: 0.2, delay: 1.7 },
];

export const CORNERS = [
  [196, 168],
  [1244, 168],
  [196, HORIZON],
  [1244, HORIZON],
] as const;

export const LABELS = [
  { x: 1258, y: 158, text: SITE.latitude },
  { x: 1258, y: 190, text: SITE.longitude },
];
