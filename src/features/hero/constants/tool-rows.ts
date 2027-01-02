import { SKILL_FOLDERS } from "@/features/skills";

const [frontend, backend, data, cloud] = SKILL_FOLDERS.map((folder) => folder.skills);

export const TOOL_ROWS = [
  [...frontend.slice(0, 6), ...data.slice(0, 2)],
  [...backend.slice(0, 5), ...cloud.slice(0, 3)],
];
