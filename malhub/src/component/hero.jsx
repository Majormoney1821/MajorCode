import React from "react";

const Hero = () => {
  return (
    <main className="w-full bg-white">

      <section className="mx-auto grid min-h-[650px] max-w-[1250px] grid-cols-1 items-center gap-10 px-8 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-0">

        <div className="max-w-[520px]">
          <h1 className="text-[36px] font-bold leading-[1.35] tracking-[-1px] text-[#303568] lg:text-[40px]">
            Born in Nigeria. Built for Africa and Beyond.
          </h1>

          <p className="mt-6 text-[16px] leading-[1.8] text-[#60646D]">
            Since 2017, MALhub has built a 50,000+ strong tech
            community, training over 15,000 individuals across
            Nigeria, empowering 150+ businesses, and creating
            1,000+ jobs. From first coding classes to scaling
            tech startups, world-class talent starts here.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="flex h-[48px] w-[190px] items-center justify-center rounded-lg bg-[#41469B] text-[14px] font-semibold text-white hover:bg-[#303578]"
            >
              Explore Courses
            </a>

            <a
              href="#contact"
              className="flex h-[48px] w-[185px] items-center justify-center rounded-lg bg-[#41469B] text-[14px] font-semibold text-white hover:bg-[#303578]"
            >
              Partner With Us
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <img
            src="/img2/home.png"
            alt="MALhub technology community"
            className="h-auto w-full max-w-[600px] object-contain"
          />
        </div>

      </section>

      <section className="flex min-h-[70px] w-full items-center justify-center bg-[#FCEBEC] px-6">
        <div className="flex flex-wrap items-center justify-center gap-4">

          <div className="flex -space-x-2">
            <span className="h-7 w-7 rounded-full border-2 border-white bg-[#41469B]" />
            <span className="h-7 w-7 rounded-full border-2 border-white bg-[#DDAA91]" />
            <span className="h-7 w-7 rounded-full border-2 border-white bg-[#303568]" />
            <span className="h-7 w-7 rounded-full border-2 border-white bg-[#C78B7C]" />
          </div>

          <p className="text-[15px] text-[#696969]">
            Over 15000+ techies trained.
            <a href="#courses" className="ml-1 text-[#41469B] hover:underline">
              Get started
            </a>{" "}
            now to begin your journey.
          </p>

        </div>
      </section>

      <div className="h-[55px] w-full bg-[#E4F5FC]" />

      <a
        href="https://wa.me/"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-7 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#41469B] text-xl text-white shadow-lg"
      >
        ☎
      </a>

    </main>
  );
};

export default Hero;