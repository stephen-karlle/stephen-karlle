import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { ProjectsSection } from "@/features/projects/board";
import { SkillsSection } from "@/features/skills";
import { TestimonialsSection } from "@/features/testimonials";

import { TechnologyStrip } from "./shared/technology-strip";

export function HomeSection() {
  return (
    <>
      <HeroSection />
      <TechnologyStrip />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
