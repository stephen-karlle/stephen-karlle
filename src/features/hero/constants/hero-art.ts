import { SITE } from "@/lib/site";

import { castShadow, LEG, type Point, scaleOnFloor, slantedLines, STEM, toPath } from "../utils/mark-geometry";

const ORIGIN: Point = [606, 170];
const SCALE = 4.72;
const HORIZON = 743.5;
const VANISHING_X = 925;

const SCENE = {
  origin: ORIGIN,
  scale: SCALE,
  horizon: HORIZON,
  vanishingX: VANISHING_X,
  light: { x: 940, height: 930, distance: 300 },
  camera: { distance: 620, height: 217 },
};

export const MARK_PLACE = `translate(${ORIGIN.join(" ")}) scale(${SCALE})`;

export const OUTLINE =
  "M4.68 121.5L117.47 2.34A3.4 3.4 0 0 0 115 -3.4H96A3.4 3.4 0 0 0 93.5 -2.3L16.9 80.79V41A3.4 3.4 0 0 0 13.5 37.6H0A3.4 3.4 0 0 0 -3.4 41V121.5";

const CIRCLE = "M130 65A56.5 56.5 0 1 1 17 65A56.5 56.5 0 1 1 130 65";
const RISING_GUIDE = "M-46 171.5L236 -129.8";
const FALLING_GUIDE = "M-30 -38.5L190 181.5";
const SIDE_STEM = toPath(scaleOnFloor(STEM, 1.18, 30));
const LARGE_STEM = toPath(scaleOnFloor(STEM, 1.46, -18));

export const ECHO = LARGE_STEM + toPath(scaleOnFloor(LEG, 1.46, -18));
export const ECHO_LINES = slantedLines(300, 1.5, [-190, 130], [20, -92]);
export const FACE_LINES = slantedLines(90, 2.2, [-40, 130], [86, -3]);
export const SHADOW = toPath(castShadow(STEM, SCENE)) + toPath(castShadow(LEG, SCENE));

export const INNER_EDGE = "M1.5 117.73L111.51 1.5L96.66 1.5L12 93.34L12 42.5L1.5 42.5ZM130.62 120L143.88 120L82.47 58.59L75.65 65.03Z";

export const FLOOR_GRID =
  Array.from({ length: 33 }, (_, index) => `M${VANISHING_X + (index - 16) * 26} ${HORIZON}L${VANISHING_X + (index - 16) * 190} 960`).join("") +
  [752, 766, 788, 822, 874, 950].map((y) => `M0 ${y}H1440`).join("");

export const RULER = Array.from({ length: 99 }, (_, index) => `M${index * 2 - 20} 121.5v${index % 5 ? -1.1 : -2.2}`).join("");

export const GUIDES = [
  { path: RISING_GUIDE, opacity: 0.3, delay: 1.9 },
  { path: FALLING_GUIDE, opacity: 0.2, delay: 2 },
  { path: "M0 121.5V-60", opacity: 0.22, delay: 2.1 },
];

export const OUTER_SHAPES = [
  { path: SIDE_STEM + toPath(scaleOnFloor(LEG, 1.18, 30)), opacity: 0.16, width: 0.2, delay: 2.3 },
  { path: CIRCLE, opacity: 0.2, width: 0.18, delay: 2.1 },
];

export const LIGHTS = [
  { path: OUTLINE, seconds: 8, delay: 0, length: 8 },
  { path: OUTLINE, seconds: 8, delay: -4, length: 4 },
  { path: CIRCLE, seconds: 13, delay: -5, length: 6 },
  { path: SIDE_STEM, seconds: 12, delay: -3, length: 6 },
  { path: RISING_GUIDE, seconds: 7, delay: -2, length: 9 },
  { path: LARGE_STEM, seconds: 16, delay: -9, length: 4 },
];

export const CORNERS: Point[] = [
  [0, 41],
  [13.5, 89.5],
  [115, 0],
  [73.5, 65],
  [147.5, 121.5],
];

const scatter = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;

  return value - Math.floor(value);
};

export const DUST = Array.from({ length: 38 }, (_, index) => ({
  x: Math.round(430 + scatter(index + 1) * 970),
  y: Math.round(260 + scatter(index + 101) * 475),
  radius: [0.8, 1, 1.3, 1.7][Math.floor(scatter(index + 201) * 4)],
  opacity: Math.round(15 + scatter(index + 301) * 40) / 100,
  seconds: Math.round(70 + scatter(index + 401) * 80) / 10,
  delay: -Math.round(scatter(index + 501) * 140) / 10,
}));

export const GHOST_LINES = slantedLines(190, 1.5, [-130, 125], [-3, -2]);

export const LABELS = [
  { x: 1172, y: 160, text: "K for Karlle" },
  { x: 1118, y: 724, text: "45°" },
  { x: 1316, y: 770, text: SITE.latitude },
  { x: 1316, y: 788, text: SITE.longitude },
];
