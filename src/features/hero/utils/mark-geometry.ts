export type Point = readonly [x: number, y: number];

export const FLOOR = 121.5;
export const STEM: Point[] = [
  [0, 121.5],
  [0, 41],
  [13.5, 41],
  [13.5, 89.5],
  [96, 0],
  [115, 0],
];
export const LEG: Point[] = [
  [130, 121.5],
  [73.5, 65],
  [82.5, 56.5],
  [147.5, 121.5],
];

const round = (value: number) => Math.round(value * 100) / 100;

export const toPath = (points: readonly Point[]) => `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join("L")}Z`;

export const scaleOnFloor = (points: readonly Point[], scale: number, shift: number): Point[] =>
  points.map(([x, y]) => [x * scale + shift, FLOOR - (FLOOR - y) * scale]);

export const slantedLines = (count: number, step: number, from: Point, to: Point) =>
  Array.from({ length: count }, (_, index) => `M${round(from[0] + index * step)} ${from[1]}L${round(to[0] + index * step)} ${to[1]}`).join("");

const alongEdges = (points: readonly Point[], spacing: number): Point[] =>
  points.flatMap(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    const steps = Math.ceil(Math.hypot(nextX - x, nextY - y) / spacing);

    return Array.from({ length: steps }, (_, step): Point => [x + ((nextX - x) * step) / steps, y + ((nextY - y) * step) / steps]);
  });

type Scene = {
  origin: Point;
  scale: number;
  horizon: number;
  vanishingX: number;
  light: { x: number; height: number; distance: number };
  camera: { distance: number; height: number };
};

export const castShadow = (points: readonly Point[], { origin, scale, horizon, vanishingX, light, camera }: Scene): Point[] =>
  alongEdges(points, 1.2).map(([x, y]) => {
    const acrossX = origin[0] + x * scale;
    const height = Math.min(Math.max(0, (FLOOR - y) * scale), light.height / 2);
    const reach = (light.distance * height) / (light.height - height);
    const landsX = light.x + (acrossX - light.x) * (1 + reach / light.distance);
    const nearness = camera.distance / Math.max(40, camera.distance - reach);

    return [vanishingX + (landsX - vanishingX) * nearness, horizon + camera.height * (nearness - 1)];
  });
