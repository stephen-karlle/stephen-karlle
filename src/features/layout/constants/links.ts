import { BEHANCE_URL, GITHUB_URL, LINKEDIN_URL, STUDIO } from "@/lib/site";

export const MENU_LINKS = [
  { name: "Projects", section: "projects" },
  { name: "Skills", section: "skills" },
  { name: "About", section: "about" },
  { name: "Reviews", section: "reviews", isWideOnly: true },
];

export const SOCIAL_LINKS = [
  { name: STUDIO.name, href: STUDIO.url },
  { name: "LinkedIn", href: LINKEDIN_URL },
  { name: "GitHub", href: GITHUB_URL },
  ...(BEHANCE_URL ? [{ name: "Behance", href: BEHANCE_URL }] : []),
];
