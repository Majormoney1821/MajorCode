
import React from "react";
import { Link } from "react-router-dom";

// WHO MALHUB IS FOR
const audiences = [
  {
    icon: "♟",
    title: "Children and Young People",
    description:
      "From kids coding classes to full professional bootcamps, MALhub has a programme for every stage - because it is never too early to start building.",
    border: "border-[#35B9F5]",
  },
  {
    icon: "♟♟",
    title: "Women in Tech",
    description:
      "MALhub is committed to closing the gender gap in tech through dedicated programmes, mentorship, and a community where women are not an afterthought - they are at the centre.",
    border: "border-[#FF646B]",
  },
  {
    icon: "♙",
    title: "Entrepreneurs and Startups",
    description:
      "An idea is just the beginning. MALhub's incubation and business support programmes help founders across Nigeria and Africa turn potential into something real.",
    border: "border-[#8585C8]",
  },
  {
    icon: "▦",
    title: "Organizations and Government",
    description:
      "Whether the goal is to fund a programme, build a partnership, or reach a community - MALhub has the infrastructure, the network, and the track record to make it work.",
    border: "border-[#35B9F5]",
  },
];

// IDEAS, STORIES AND UPDATES
// Change the image paths to match the actual filenames in public/img2/
const articles = [
  {
    image: "/img2/Desk.png",
    date: "November 16, 2026",
    title:
      "Partnering for Digital Inclusion: MALhub’s Approach to Expanding Digital Opportunities",
    description:
      "Discover how MALhub advances digital inclusion through technology education, strategic partnerships, and practical opportunities.",
  },
  {
    image: "/img2/Beyond.jpg",
    date: "November 5, 2026",
    title:
      "Beyond the Desk: 10 Things to Look for in a Co-Working Space in Ilorin Before You Commit",
    description:
      "As the demand for flexible workspaces continues to grow, more professionals are looking for the right environment.",
  },
  {
    image: "/img2/7 reason.jpg",
    date: "October 13, 2026",
    title:
      "7 Reasons Why Soft Skills Matter More in the Age of AI",
    description:
      "Artificial intelligence is changing the workplace faster than many professionals expected. From communication to teamwork.",
  },
];

const HomeSections = () => {
  return (
    <>
      {/* SECTION ONE: WHO MALHUB IS FOR */}

      <section className="w-full bg-[#E6F6FC] px-5 py-18.75">
        <div className="mx-auto max-w-345">

          <div className="text-center">
            <h2 className="text-[30px] font-bold tracking-[-1px] text-[#202344] md:text-[34px]">
              Who MALhub Is For
            </h2>

            <p className="mt-3 text-[16px] text-[#858585]">
              Whoever You Are, There Is a Place for You Here
            </p>
          </div>

          <div className="mt-18.75 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {audiences.map((item, index) => (
              <div
                key={index}
                className={`flex min-h-106.25 flex-col items-center rounded-[19px] border ${item.border} px-6 py-12 text-center`}
              >

                <div
                  className={`flex h-17.5 w-17.5 items-center justify-center rounded-full text-[25px] font-bold ${
                    index === 2
                      ? "bg-[#38B1E5] text-white"
                      : "bg-[#D3F0FC] text-[#35AEE4]"
                  }`}
                >
                  {item.icon}
                </div>

                <h3 className="mt-8.75 min-h-12 text-[20px] font-bold leading-[1.15] text-[#252744]">
                  {item.title}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.65] text-[#737373]">
                  {item.description}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* SECTION TWO: IDEAS, STORIES AND UPDATES */}

      <section className="w-full bg-white px-5 py-13.75">
        <div className="mx-auto max-w-345">

          <h2 className="text-center text-[30px] font-bold tracking-[-1px] text-[#202344] md:text-[34px]">
            Ideas, Stories, and Updates
          </h2>

          <div className="mt-16.25 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

            {articles.map((article, index) => (
              <article
                key={index}
                className="overflow-hidden rounded-xl bg-[#FAFAFA]"
              >

                {/* ARTICLE IMAGE */}
                <Link to="/news-events" className="block">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-46.25 w-full object-cover"
                  />
                </Link>

                {/* PURPLE IMAGE BORDER */}
                <div className="h-1.75 w-full bg-[#41469B]" />

                {/* ARTICLE CONTENT */}
                <div className="px-3 pb-6 pt-5">

                  <p className="text-[13px] text-[#A5A5A5]">
                    ◷ &nbsp;{article.date}
                  </p>

                  <Link to="/news-events">
                    <h3 className="mt-5 text-[15px] font-bold leading-normal text-[#292929] hover:text-[#41469B]">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="mt-4 text-[13px] leading-[1.6] text-[#888888]">
                    {article.description}
                  </p>

                </div>
              </article>
            ))}

          </div>

          {/* EXPLORE INSIGHTS BUTTON */}
          <div className="mt-8 flex justify-center">
            <Link
              to="/news-events"
              className="inline-flex items-center gap-2 rounded-full border border-[#41469B] px-3 py-1 text-[15px] font-semibold text-[#41469B] transition hover:bg-[#41469B] hover:text-white"
            >
              Explore Insights
              <span>➜</span>
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default HomeSections;
