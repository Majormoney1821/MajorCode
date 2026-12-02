
import React from "react";

const CareerCTA = () => {
  return (
    <section className="w-full bg-[#1c1d40] py-12 md:py-14 px-5">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-white text-2xl md:text-[28px] font-bold leading-tight max-w-[550px] mx-auto">
          Interested in working with our goal driven team?
        </h2>

        <a
          href="/careers"
          className="inline-flex items-center justify-center mt-7
          w-[170px] h-[42px] rounded-lg border border-white
          text-white text-xs font-semibold
          hover:bg-white hover:text-[#1c1d40]
          transition duration-300"
        >
          Visit Careers Page
        </a>

      </div>
    </section>
  );
};

export default CareerCTA;

