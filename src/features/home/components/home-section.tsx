import { AboutSection } from "@/features/about";
import { ContactSection } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { WorkSection } from "@/features/projects/showcase";
import { SkillsSection } from "@/features/skills";
import { TestimonialsSection } from "@/features/testimonials";

export function HomeSection() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <SkillsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
