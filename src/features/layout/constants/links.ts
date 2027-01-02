import { BEHANCE_URL, GITHUB_URL, LINKEDIN_URL, STUDIO } from "@/lib/site";

export const MENU_LINKS = [
  { name: "Work", section: "work" },
  { name: "Experience", section: "experience" },
  { name: "Projects", section: "projects", isWideOnly: true },
  { name: "Skills", section: "skills" },
  { name: "Reviews", section: "reviews" },
];

export const SOCIAL_LINKS = [
  { name: STUDIO.name, href: STUDIO.url },
  { name: "LinkedIn", href: LINKEDIN_URL },
  { name: "GitHub", href: GITHUB_URL },
  ...(BEHANCE_URL ? [{ name: "Behance", href: BEHANCE_URL }] : []),
];
