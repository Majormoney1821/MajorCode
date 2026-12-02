
import React from "react";

// LEARNING OPTIONS
const learningOptions = [
  {
    title: "Learn In Person, in Ilorin",
    description:
      "Hands-on, classroom-based training delivered by practitioners who have done the work themselves. Built for people who learn better with real-time support and a community around them.",
    image: "/img2/Bp1.webp",
    imagePosition: "right",
    background: "bg-[#05A4E8]",
  },
  {
    title: "Learn From Anywhere",
    description:
      "The same quality of training, delivered online. Nigerians at home and across the diaspora, learners from across Africa, and anyone who wants to build serious tech skills without relocating or rearranging their life – this one is for you.",
    image: "/img2/Bp2.webp",
    imagePosition: "left",
    background: "bg-[#1C1D40]",
  },
];

// ECOSYSTEM SERVICES
const ecosystemServices = [
  {
    icon: "👥",
    title: "Reserve a Work Space",
    description:
      "A productive, well-equipped workspace in the heart of Ilorin built for freelancers, remote workers, and growing teams who want more than just a desk.",
    border: "border-[#35B9F5]",
    iconBg: "bg-[#B9EAFB]",
    iconColor: "text-[#00A4E8]",
  },
  {
    icon: "✋",
    title: "Apply for Incubation",
    description:
      "Early-stage founders get access to workspace, mentorship, funding guidance, and a network of people who have built businesses from scratch. Ideas are welcome here – so is the hard work it takes to turn them into something.",
    border: "border-[#FF646B]",
    iconBg: "bg-[#FAD5D5]",
    iconColor: "text-[#E66A6A]",
  },
  {
    icon: "✦",
    title: "Business Support & Consultations",
    description:
      "From digital strategy to business development, MALhub works with small businesses and entrepreneurs to solve real problems and build for growth.",
    border: "border-[#8585C8]",
    iconBg: "bg-[#D5F1FC]",
    iconColor: "text-[#35AEE4]",
  },
  {
    icon: "🤝",
    title: "Partnership & Collaboration",
    description:
      "MALhub works with NGOs, government agencies, international organizations, and academic institutions to design and deliver tech programmes that create lasting impact. If there is a community to reach, there is a way to do it together.",
    border: "border-[#35B9F5]",
    iconBg: "bg-[#B9EAFB]",
    iconColor: "text-[#00A4E8]",
  },
];

const HomeExtraSections = () => {
  return (
    <>
      {/* SECTION 1: PHYSICAL OR VIRTUAL LEARNING */}

      <section className="w-full bg-white px-5 py-12 md:py-[65px]">
        <div className="mx-auto max-w-[1380px]">

          <div className="mb-12 text-center">
            <h2 className="text-[24px] font-bold tracking-tight text-[#202344] md:text-[30px]">
              Physical or virtual – Beginner or intermediate?
            </h2>

            <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-[1.5] text-[#858585]">
              MALhub's courses are built around real skills, real practice,
              and real outcomes – not just certificates.
              <br className="hidden md:block" />
              They are continuously updated to keep up with trends and
              global workforce needs.
            </p>
          </div>

          <div className="mx-auto flex max-w-[920px] flex-col gap-5">

            {learningOptions.map((item, index) => (
              <div
                key={index}
                className={`grid min-h-[260px] grid-cols-1 items-center gap-6 rounded-[16px] ${item.background} p-5 md:grid-cols-2 md:gap-8 md:p-7`}
              >

                {/* TEXT */}
                <div
                  className={`flex flex-col justify-center ${
                    item.imagePosition === "left"
                      ? "md:order-2"
                      : "md:order-1"
                  }`}
                >
                  <h3 className="text-[19px] font-bold text-white md:text-[21px]">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-[440px] text-[12px] font-medium leading-[1.5] text-white">
                    {item.description}
                  </p>

                  <div className="mt-8">
                    <a
                      href="#courses"
                      className="inline-flex items-center gap-2 rounded-[6px] bg-[#41469B] px-6 py-3 text-[12px] font-semibold text-white transition hover:bg-[#30346F]"
                    >
                      Explore Courses
                      <span>❯</span>
                    </a>
                  </div>
                </div>

                {/* IMAGE */}
                <div
                  className={`h-[190px] overflow-hidden rounded-[10px] md:h-[220px] ${
                    item.imagePosition === "left"
                      ? "md:order-1"
                      : "md:order-2"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* SECTION 2: MORE THAN TRAINING */}

      <section className="w-full bg-[#E6F6FC] px-5 py-[65px] md:py-[75px]">
        <div className="mx-auto max-w-[1380px]">

          <div className="text-center">
            <h2 className="text-[24px] font-bold tracking-tight text-[#202344] md:text-[30px]">
              More Than Training. A Complete Ecosystem.
            </h2>

            <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-[1.5] text-[#858585]">
              MALhub is a full ecosystem. Whether you need a place to work,
              support to launch a business, or a partner to deliver a
              tech programme – it is all here.
            </p>
          </div>

          {/* FOUR SERVICE CARDS */}

          <div className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {ecosystemServices.map((item, index) => (
              <div
                key={index}
                className={`flex min-h-[255px] flex-col items-center rounded-[12px] border ${item.border} px-4 py-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md`}
              >

                {/* ICON */}
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-full ${item.iconBg} ${item.iconColor} text-[22px]`}
                >
                  {item.icon}
                </div>

                {/* TITLE */}
                <h3 className="mt-5 min-h-[38px] text-[14px] font-bold leading-[1.2] text-[#252744]">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 text-[11px] leading-[1.55] text-[#777777]">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* SECTION 3: THE NUMBERS SPEAK FOR THEMSELVES */}

      <section className="w-full bg-white px-5 py-[65px]">
        <div className="mx-auto max-w-[1380px] text-center">

          <h2 className="text-[24px] font-bold tracking-tight text-[#202344] md:text-[30px]">
            The Numbers Speak for Themselves
          </h2>

          <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-[1.5] text-[#858585]">
            From a first cohort in Ilorin in 2017 to a community that now
            spans Nigeria, the diaspora, and across Africa – MALhub's
            impact keeps growing.
          </p>

        </div>
      </section>

    </>
  );
};

export default HomeExtraSections;
