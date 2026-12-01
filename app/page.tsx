import PortfolioLayout from "@/components/layout/PortfolioLayout";
import AboutSection from "@/components/sections/About";
import HomeSection from "@/components/sections/Home";
import ProjectsSection from "@/components/sections/Projects";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import HowIWork from "@/components/sections/HowIWork";

export default function Home() {
  return (
    <PortfolioLayout>
      <HomeSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <HowIWork />
      <ContactSection />
    </PortfolioLayout>
  );
}
