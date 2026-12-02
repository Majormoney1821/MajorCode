
import React from "react";

// IMPORT COMPONENTS
import Navbar from "../component/Navbar";
import AboutHero from "../component/AboutHero";
import AboutStory from "../component/AboutStory";
import AboutMissionVision from "../component/AboutMissionVision";
import AboutGoalsImpact from "../component/AboutGoalsImpact";
import TeamSection from "../component/TeamSection";
import CareerCTA from "../component/CareerCTA";
import Footer from "../component/Footer";

const About = () => {
  return (
    <div className="min-h-screen w-full bg-white overflow-x-hidden">

      {/* FIXED NAVIGATION */}
      <Navbar />

      <main className="w-full pt-[90px]">

        {/* SECTION 1: ABOUT HERO AND INTRODUCTION */}
        <AboutHero />

        {/* SECTION 2: ABOUT MALHUB STORY */}
        <AboutStory />

        {/* SECTION 3: MISSION AND VISION */}
        <AboutMissionVision />

        {/* SECTION 4: GOALS, OBJECTIVES AND IMPACT */}
        <AboutGoalsImpact />

        {/* SECTION 5: THE PEOPLE BEHIND MALHUB */}
        <TeamSection />

        {/* SECTION 6: CAREER CALL TO ACTION */}
        <CareerCTA />

      </main>

      {/* SECTION 7: FOOTER */}
      <Footer />

    </div>
  );
};

export default About;
