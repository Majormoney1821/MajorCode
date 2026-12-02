
import React from "react";

const goals = [
  {
    icon: "♟",
    color: "bg-[#D8F3FF]",
    iconColor: "text-[#35B5E9]",
    title: "Skills for Life",
    description:
      "To train the next generation of African tech talent – with a deliberate focus on children, young people, and women who have had the least access to quality digital education. Whether in a classroom in Ilorin or a virtual session joined from London, the standard is the same.",
  },
  {
    icon: "✋",
    color: "bg-[#D8F3FF]",
    iconColor: "text-[#35B5E9]",
    title: "Building Businesses",
    description:
      "To support startups and small businesses with mentorship, workspace, funding guidance, and the networks they need to grow, create jobs, and contribute to the African economy.",
  },
  {
    icon: "♟♟",
    color: "bg-[#FFD9D9]",
    iconColor: "text-[#E83C42]",
    title: "A Community Without Borders",
    description:
      "To sustain and grow a tech community that connects individuals, entrepreneurs, educators, and organizations across Nigeria, Africa, and the diaspora – with no geography as a barrier to belonging.",
  },
  {
    icon: "♧",
    color: "bg-[#FFD9D9]",
    iconColor: "text-[#E83C42]",
    title: "Partnerships That Create Change",
    description:
      "To work with NGOs, government agencies, corporates, and international organizations to design and deliver programmes that produce real, measurable outcomes for real people.",
  },
];

const statistics = [
  {
    number: "1000+",
    label: "Jobs created",
  },
  {
    number: "15000+",
    label: "Student Trained",
  },
  {
    number: "50000+",
    label: "Community Members",
  },
  {
    number: "150+",
    label: "Entrepreneurs Supported",
  },
];

const AboutGoalsImpact = () => {
  return (
    <>
      {/* GOALS AND OBJECTIVES */}
      <section className="w-full bg-white px-5 pb-12 pt-8 md:pb-16">

        <div className="mx-auto max-w-[950px]">

          {/* Heading */}
          <div className="text-center">
            <h2 className="text-[24px] font-bold tracking-[-1px] text-[#202344] md:text-[26px]">
              Goals and Objectives
            </h2>

            <p className="mt-5 text-[13px] text-[#858585]">
              MALhub works towards four clear goals:
            </p>
          </div>

          {/* Goals Grid */}
          <div className="mt-10 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

            {goals.map((goal, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >

                {/* Icon */}
                <div
                  className={`flex h-[55px] w-[55px] items-center justify-center rounded-full ${goal.color} ${goal.iconColor} text-[23px] font-bold`}
                >
                  {goal.icon}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-[13px] font-bold leading-[1.4] text-[#222222]">
                  {goal.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-[12px] leading-[1.55] text-[#777777]">
                  {goal.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* MALHUB IMPACT STATISTICS */}
      <section className="w-full bg-white px-5 pb-16 pt-8 md:pt-12">

        <div className="mx-auto max-w-[552px]">

          {/* Team Image */}
          <div className="overflow-hidden rounded-t-[14px]">
            <img
             src="/img2/people.webp"
              alt="MALhub community members"
              className="h-[160px] w-full object-cover object-center md:h-[160px]"
            />
          </div>

          {/* Statistics Panel */}
          <div className="grid grid-cols-2 gap-y-7 rounded-b-[8px] bg-[#41469B] px-4 py-7 text-center sm:grid-cols-4 sm:gap-2 sm:px-5 md:py-8">

            {statistics.map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center">

                <h3 className="text-[22px] font-bold tracking-tight text-white md:text-[23px]">
                  {stat.number}
                </h3>

                <p className="mt-1 max-w-[110px] text-[11px] font-semibold leading-[1.4] text-white">
                  {stat.label}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  );
};

export default AboutGoalsImpact;
