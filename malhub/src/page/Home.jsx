
import React from "react";

// IMPORT COMPONENTS
import Navbar from "../component/Navbar";
import Hero from "../component/hero";
import HomeSections from "../component/HomeSections";
import HomeExtraSections from "../component/HomeExtraSections";
import HomeStatsWorkshops from "../component/HomeStatsWorkshops";
import TrustedBy from "../component/TrustedBy";
import Footer from "../component/Footer";

const Home = () => {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white">

      {/* FIXED NAVIGATION */}
      <Navbar />

      {/* HOME PAGE CONTENT */}
      <main className="w-full pt-[90px]">

        {/* SECTION 1: HERO */}
        <Hero />

        {/* SECTION 2: WHO MALHUB IS FOR + IDEAS AND STORIES */}
        <HomeSections />

        {/* SECTION 3: PHYSICAL OR VIRTUAL + ECOSYSTEM */}
        <HomeExtraSections />

        {/* SECTION 4: STATISTICS + WORKSHOP CAROUSEL */}
        <HomeStatsWorkshops />

        {/* SECTION 5: TRUSTED BY PARTNERS */}
        <TrustedBy />

        {/* SECTION 6: FOOTER */}
        <Footer />

      </main>

    </div>
  );
};

export default Home;
