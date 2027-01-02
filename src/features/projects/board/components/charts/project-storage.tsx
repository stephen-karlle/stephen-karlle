import { getProjectYear, PROJECTS } from "@/features/projects/shared";

import { BOARD_ITEMS } from "../../constants/board-items";

const ARC_PATH = "M 10,50 A 40,40 0 0,1 90,50";

type ProjectStorageProps = {
  activeIndex: number;
};

export function ProjectStorage({ activeIndex }: ProjectStorageProps) {
  const arcLength = 100 / BOARD_ITEMS.length;
  const [firstYear] = PROJECTS.map(getProjectYear).sort();

  return (
    <div className="flex flex-col items-center border-t border-gray-900 p-4">
      <p className="text-base font-medium text-gray-200">Project Storage</p>
      <div className="relative flex h-28 items-center justify-center">
        <svg width="200" height="104" viewBox="0 0 100 52">
          <path d={ARC_PATH} fill="none" stroke="var(--color-gray-900)" strokeWidth={5} />
          <path
            d={ARC_PATH}
            fill="none"
            stroke="var(--color-brand-500)"
            strokeWidth={5}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${arcLength} 200`}
            strokeDashoffset={-arcLength * activeIndex}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute top-14 text-center">
          <p className="text-xl font-semibold text-gray-200">{BOARD_ITEMS.length} projects</p>
          <p className="text-xs text-gray-500">
            {firstYear} to now
          </p>
        </div>
      </div>
    </div>
  );
}
