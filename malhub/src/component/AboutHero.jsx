
import React from "react";

const AboutHero = () => {
  return (
    <section className="w-full bg-white px-5 pt-16 md:pt-20">
      <div className="mx-auto max-w-[1040px]">

        <div
          className="relative flex h-[260px] md:h-[320px] w-full
          items-center justify-center overflow-hidden
          rounded-[8px] bg-[#41469B]"
        >
          {/* Background Image */}
          <img
            src="/img2/about.webp"
            alt="MALhub team and training centre"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Purple Overlay */}
          <div className="absolute inset-0 bg-[#41469B]/65"></div>

          {/* Heading */}
          <div className="relative z-10 px-5 text-center">
            <h1 className="text-[20px] font-bold tracking-tight text-white md:text-[24px]">
              About MALhub - Nigeria's Grassroots-to-Global Tech Training Hub
            </h1>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;
