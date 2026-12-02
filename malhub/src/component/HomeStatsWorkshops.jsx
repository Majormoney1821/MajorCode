
import React, { useState } from "react";

// ======================================
// STATISTICS DATA
// ======================================

const statistics = [
  {
    icon: "👔",
    number: "1000+",
    label: "Jobs Created",
    background: "bg-[#EEEEF6]",
    iconBackground: "bg-[#FFD1D1]",
    iconColor: "text-red-600",
  },
  {
    icon: "🎓",
    number: "15,000+",
    label: "Students Trained",
    background: "bg-[#E5F5FC]",
    iconBackground: "bg-[#DADFFF]",
    iconColor: "text-[#41469B]",
  },
  {
    icon: "✦",
    number: "150+",
    label: "Business Supported",
    background: "bg-[#FCEBEC]",
    iconBackground: "bg-[#C8F0FF]",
    iconColor: "text-[#35AEE4]",
  },
  {
    icon: "👥",
    number: "50,000+",
    label: "Community Members",
    background: "bg-[#EEEEF6]",
    iconBackground: "bg-[#FFD1D1]",
    iconColor: "text-red-600",
  },
];

// ======================================
// WORKSHOP VIDEOS
// Replace these image paths with yours
// ======================================

const workshops = [
  {
    image: "/img2/workshop-1.png",
    title: "What is Data Analysis?",
    video: "https://www.youtube.com/",
  },
  {
    image: "/img2/workshop-2.png",
    title: "What is Front-End Coding?",
    video: "https://www.youtube.com/",
  },
  {
    image: "/img2/workshop-3.png",
    title: "What is Fullstack Development?",
    video: "https://www.youtube.com/",
  },
  {
    image: "/img2/workshop-4.png",
    title: "Introduction to Technology",
    video: "https://www.youtube.com/",
  },
  {
    image: "/img2/workshop-5.png",
    title: "Learn New Digital Skills",
    video: "https://www.youtube.com/",
  },
];

// ======================================
// MAIN COMPONENT
// ======================================

const HomeStatsWorkshops = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const previousIndex =
    (activeIndex - 1 + workshops.length) % workshops.length;

  const nextIndex =
    (activeIndex + 1) % workshops.length;

  const selectWorkshop = (index) => {
    setActiveIndex(index);
  };

  const previousWorkshop = () => {
    setActiveIndex(previousIndex);
  };

  const nextWorkshop = () => {
    setActiveIndex(nextIndex);
  };

  return (
    <>
      {/* ==================================
          SECTION 1: STATISTICS
      ================================== */}

      <section className="w-full bg-white px-5 py-[65px] md:py-[75px]">

        <div className="mx-auto max-w-[1380px]">

          <div className="text-center">

            <h2 className="text-[24px] font-bold tracking-tight text-[#202344] md:text-[30px]">
              The Numbers Speak for Themselves
            </h2>

            <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-[1.5] text-[#858585]">
              From a first cohort in Ilorin in 2017 to a community that now
              spans Nigeria, the diaspora, and across Africa – MALhub's
              impact keeps growing.
            </p>

          </div>

          {/* STATISTIC CARDS */}

          <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-2 gap-5 md:grid-cols-4 md:gap-[60px]">

            {statistics.map((item, index) => (

              <div
                key={index}
                className={`flex min-h-[220px] flex-col items-center justify-center rounded-[9px] ${item.background} px-3 py-7 text-center md:min-h-[300px]`}
              >

                {/* ICON */}

                <div
                  className={`flex h-[70px] w-[70px] items-center justify-center rounded-full ${item.iconBackground} ${item.iconColor} text-[27px]`}
                >
                  {item.icon}
                </div>

                {/* NUMBER */}

                <h3 className="mt-7 text-[21px] font-bold text-[#171717]">
                  {item.number}
                </h3>

                {/* LABEL */}

                <p className="mt-3 text-[12px] text-[#777777]">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ==================================
          SECTION 2: WORKSHOP CAROUSEL
      ================================== */}

      <section className="w-full overflow-hidden bg-[#E6F6FC] px-4 py-[65px] md:py-[80px]">

        <div className="mx-auto max-w-[1380px]">

          {/* HEADING */}

          <h2 className="mb-12 text-center text-[23px] font-bold tracking-tight text-[#202344] md:text-[30px]">
            Explore our hand-on workshops today
          </h2>


          {/* CAROUSEL */}

          <div className="relative mx-auto flex max-w-[1100px] items-center justify-center">

            {/* LEFT PREVIEW */}

            <button
              type="button"
              onClick={previousWorkshop}
              aria-label="Previous workshop"
              className="absolute left-0 z-10 hidden h-[440px] w-[250px] overflow-hidden opacity-60 transition hover:opacity-90 md:block"
            >

              <img
                src={workshops[previousIndex].image}
                alt={workshops[previousIndex].title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-white/25 p-4">
                <h3 className="text-center text-[24px] font-bold text-[#C75D5D]">
                  {workshops[previousIndex].title}
                </h3>
              </div>

            </button>


            {/* MAIN FEATURED WORKSHOP */}

            <div className="relative z-20 w-full max-w-[810px] overflow-hidden bg-black shadow-lg">

              {/* FEATURED IMAGE */}

              <div className="relative aspect-[1.47/1] w-full">

                <img
                  key={activeIndex}
                  src={workshops[activeIndex].image}
                  alt={workshops[activeIndex].title}
                  className="h-full w-full object-cover"
                />

                {/* MALHUB LABEL */}

                <div className="absolute right-5 top-4 text-[11px] font-bold text-white">
                  by Malhub
                </div>

                {/* PLAY BUTTON */}

                <a
                  href={workshops[activeIndex].video}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${workshops[activeIndex].title}`}
                  className="absolute left-1/2 top-1/2 flex h-[65px] w-[65px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#41469B] text-[25px] text-white shadow-lg transition hover:scale-110"
                >
                  ▶
                </a>

              </div>

              {/* BLACK BOTTOM BORDER */}

              <div className="h-[22px] w-full bg-black" />

            </div>


            {/* RIGHT PREVIEW */}

            <button
              type="button"
              onClick={nextWorkshop}
              aria-label="Next workshop"
              className="absolute right-0 z-10 hidden h-[440px] w-[250px] overflow-hidden opacity-60 transition hover:opacity-90 md:block"
            >

              <img
                src={workshops[nextIndex].image}
                alt={workshops[nextIndex].title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-white/25 p-4">
                <h3 className="text-center text-[24px] font-bold text-[#C75D5D]">
                  {workshops[nextIndex].title}
                </h3>
              </div>

            </button>

          </div>


          {/* THUMBNAIL SELECTORS */}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">

            {workshops.map((workshop, index) => (

              <button
                key={index}
                type="button"
                onClick={() => selectWorkshop(index)}
                aria-label={`Select ${workshop.title}`}
                aria-pressed={activeIndex === index}
                className={`h-[65px] w-[90px] overflow-hidden rounded-[7px] border-[3px] transition duration-200 ${
                  activeIndex === index
                    ? "border-[#41469B] opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >

                <img
                  src={workshop.image}
                  alt={workshop.title}
                  className="h-full w-full object-cover"
                />

              </button>

            ))}

          </div>

        </div>

      </section>

    </>
  );
};

export default HomeStatsWorkshops;
