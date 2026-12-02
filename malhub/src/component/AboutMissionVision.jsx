
import React from "react";

const AboutMissionVision = () => {
  return (
    <section className="w-full bg-white px-5 py-12 md:py-16">
      <div className="mx-auto max-w-[1050px] space-y-10 md:space-y-[30px]">

        {/* OUR MISSION */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-[65px]">

          {/* Mission Text */}
          <div className="flex flex-col justify-center">
            <h2 className="text-[25px] font-bold tracking-[-1px] text-[#202344] md:text-[26px]">
              Our Mission
            </h2>

            <p className="mt-5 text-[14px] leading-[1.8] text-[#777777]">
              To equip children, young people, women, and entrepreneurs
              across Africa with practical tech skills, the tools to build
              real businesses, and a community that supports their growth –
              from wherever they are starting, to wherever they want to go.
            </p>
          </div>

          {/* Mission Image */}
          <div className="w-full overflow-hidden rounded-[12px]">
            <img
              src="/img2/vision.webp"
              alt="MALhub students attending a training session"
              className="h-[260px] w-full object-cover md:h-[324px]"
            />
          </div>

        </div>

        {/* OUR VISION */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-[65px]">

          {/* Vision Image */}
          <div className="order-2 w-full overflow-hidden rounded-[12px] md:order-1">
            <img
              src="/img2/mission.webp"
              alt="MALhub team supporting young technology learners"
              className="h-[260px] w-full object-cover md:h-[324px]"
            />
          </div>

          {/* Vision Text */}
          <div className="order-1 flex flex-col justify-center md:order-2">
            <h2 className="text-[25px] font-bold tracking-[-1px] text-[#202344] md:text-[26px]">
              Our Vision
            </h2>

            <p className="mt-5 text-[14px] leading-[1.8] text-[#777777]">
              A future where an ambitious young person anywhere in Africa –
              regardless of background, location, or resources – has access
              to the skills, support, and community they need to build a
              life and career in tech.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutMissionVision;
