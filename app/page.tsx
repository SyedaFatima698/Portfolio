import React from "react";
import ProjectSection from "@/components/ProjectSection";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import EducationAndSkillSection from "@/components/EducationAndSkillSection";


function page() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <EducationAndSkillSection />
      <ProjectSection />
    </div>
  );
}

export default page;