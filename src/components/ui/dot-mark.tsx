import { timing } from "@/lib/timing";
import { cn } from "@/lib/utils";

type Point = [number, number];

const GAP = 4.5;
const COLUMNS = 41;
const ROWS = 35;

const STEM: Point[] = [[0, 121.5], [0, 41], [13.5, 41], [13.5, 89.5], [96, 0], [115, 0]];
const LEG: Point[] = [[130, 121.5], [73.5, 65], [82.5, 56.5], [147.5, 121.5]];

function isInside([x, y]: Point, shape: Point[]) {
  return shape.reduce((inside, [ax, ay], index) => {
    const [bx, by] = shape[(index || shape.length) - 1];
    const isCrossing = ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax;

    return isCrossing ? !inside : inside;
  }, false);
}

const DOTS = Array.from({ length: COLUMNS * ROWS }, (_, index): Point => [
  (index % COLUMNS) * GAP - 16,
  Math.floor(index / COLUMNS) * GAP - 15,
]);

const LIT = DOTS.filter((dot) => isInside(dot, STEM) || isInside(dot, LEG));

export function DotMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-18.5 -17.5 185 158" aria-hidden className={cn("overflow-visible", className)}>
      <defs>
        <pattern id="dot-mark" x="-18.25" y="-17.25" width={GAP} height={GAP} patternUnits="userSpaceOnUse">
          <circle cx="2.25" cy="2.25" r="0.55" fill="#c4b5fd" fillOpacity="0.24" />
        </pattern>
      </defs>
      <rect x="-360" y="-360" width="900" height="900" fill="url(#dot-mark)" />
      {LIT.map(([x, y]) => (
        <circle key={`${x} ${y}`} className="twinkle" style={timing((x + y) / 60)} cx={x} cy={y} r="1.75" fill="#ddd6fe" />
      ))}
    </svg>
  );
}
