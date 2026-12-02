
const newsArticles = [
  {
    image: "/img2/card 1.png",
    date: "November 16, 2026",
    title: "Partnering for Digital Inclusion: MALhub’s Approach to Expanding Digital Opportunities",
    description: "Discover how MALhub advances digital inclusion through technology education, strategic partnerships, practical opportunities and more.",
  },
  {
    image: "/img2/card 2.jpg",
    date: "November 5, 2026",
    title: "Beyond the Desk: 10 Things to Look for in a Co-Working Space in Ilorin Before You Commit",
    description: "As the demand for flexible workspaces continues to grow, more professionals are looking for the right co-working space.",
  },
  {
    image: "/img2/card 3.jpg",
    date: "October 13, 2026",
    title: "7 Reasons Why Soft Skills Matter More in the Age of AI",
    description: "Artificial intelligence is changing the workplace faster than many professionals expected.",
  },
  {
    image: "/img2/card 4.png",
    date: "October 8, 2026",
    title: "Coding for Kids in Nigeria: What Parents Need to Know",
    description: "Coding is no longer a skill reserved for university students. Discover what parents need to know.",
  },
  {
    image: "/img2/card 5.webp",
    date: "August 6, 2026",
    title: "AI Security Explained: How to Protect Data, Models, and Intelligent Systems",
    description: "Learn how to protect your data, AI models and intelligent systems from security threats.",
  },
  {
    image: "/img2/card 6.webp",
    date: "July 15, 2026",
    title: "Zero Trust Security Explained: Why Modern Web Applications Need Continuous Protection",
    description: "Learn how Zero Trust security protects modern web applications from evolving cyber threats.",
  },
  {
    image: "/img2/card 7.webp",
    date: "July 8, 2026",
    title: "How AI Is Redefining Work, Innovation, and Business Growth",
    description: "Discover how AI automation is transforming businesses through machine learning and intelligent workflows.",
  },
  {
    image: "/img2/card 8.webp",
    date: "June 20, 2026",
    title: "How to Use Digital Security to Protect Yourself During Banditry in Nigeria",
    description: "Learn how digital security can help protect you during periods of insecurity.",
  },
  {
    image: "/img2/card 9.webp",
    date: "June 9, 2026",
    title: "Beginner Myths About Cybersecurity: Facts Every Future Cybersecurity Professional Should Know",
    description: "Cybersecurity has become one of the most important skills and disciplines for professionals.",
  },
  {
    image: "/img2/card 10.webp",
    date: "May 25, 2026",
    title: "Cybersecurity in the AI Era",
    description: "Artificial intelligence is transforming the digital world at an unexpected pace.",
  },
];

const studentArticles = [
  newsArticles[0],
  newsArticles[1],
  newsArticles[2],
  newsArticles[3],
];

function NewsEventsSection() {
  return (
    <div className="bg-[#fafafa]">

      {/* Main News and Events Section */}
      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-[1360px]">

          <h1 className="mb-10 text-center text-3xl font-bold text-gray-900 md:text-4xl">
            News and Events
          </h1>

          <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2">

            {newsArticles.map((article, index) => (
              <article key={index} className="min-w-0">

                <div className="overflow-hidden rounded-t-xl">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-[330px] w-full object-cover"
                  />
                </div>

                <div className="h-3 rounded-b-lg bg-[#41469a]"></div>

                <div className="px-2 pt-4">

                  <p className="mb-3 text-xs text-gray-400">
                    ◉ {article.date}
                  </p>

                  <h2 className="mb-3 text-base font-semibold leading-6 text-gray-900">
                    {article.title}
                  </h2>

                  <p className="text-sm leading-6 text-gray-500">
                    {article.description}
                  </p>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* Recent from Students Section */}
      <section className="border-t border-gray-300 px-5 py-10 md:px-10">
        <div className="mx-auto max-w-[1360px]">

          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            Recent from Students
          </h2>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

            {studentArticles.map((article, index) => (
              <article key={index} className="min-w-0">

                <div className="overflow-hidden rounded-t-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-24 w-full object-cover md:h-28"
                  />
                </div>

                <div className="h-2 rounded-b-lg bg-[#41469a]"></div>

                <div className="pt-3">

                  <p className="mb-3 text-[10px] text-gray-400">
                    ◉ {article.date}
                  </p>

                  <h3 className="mb-2 text-xs font-semibold leading-5 text-gray-900">
                    {article.title}
                  </h3>

                  <p className="text-[10px] leading-4 text-gray-500">
                    {article.description}
                  </p>

                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}

export default NewsEventsSection;
