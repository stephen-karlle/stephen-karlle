import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { ProjectsSection, StudioSection } from "@/features/projects/showcase";
import { SkillsSection } from "@/features/skills";
import { TestimonialsSection } from "@/features/testimonials";

export function HomeSection() {
  return (
    <>
      <HeroSection />
      <StudioSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
