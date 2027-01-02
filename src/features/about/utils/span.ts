import type { Job, School } from "../types/about.types";

const FIRST_YEAR = 2019;

const toYears = (date: string) => {
  const day = date === "Present" ? new Date() : new Date(`1 ${date}`);

  return day.getFullYear() + day.getMonth() / 12;
};

const LAST = toYears("Present") + 0.25;
const toPercent = (years: number) => ((years - FIRST_YEAR) / (LAST - FIRST_YEAR)) * 100;

export const YEARS = Array.from({ length: Math.floor(LAST) - FIRST_YEAR + 1 }, (_, index) => ({
  year: FIRST_YEAR + index,
  left: toPercent(FIRST_YEAR + index),
}));

export function getSpan({ date }: Job | School) {
  const start = toPercent(toYears(date.start));

  return { left: `${start}%`, width: `${toPercent(toYears(date.end)) - start}%` };
}
