
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {

  const learnLinks = [
    "Frontend Coding",
    "Data Analyst",
    "Product Design",
    "Cybersecurity",
    "Graphic Design",
  ];

  const quickLinks = [
    "Tech Skills",
    "Physical Bootcamp",
    "Innovation Hub",
    "Startups",
    "Become a Mentor",
  ];

  const companyLinks = [
    "About Us",
    "Become a Tech Whiz",
    "Careers",
    "Affiliate",
    "Event",
  ];

  const policyLinks = [
    "Terms and Conditions",
    "Refund Policy",
    "Privacy and Policy",
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: "in" },
    { name: "X", icon: "X" },
    { name: "Instagram", icon: "◎" },
    { name: "Email", icon: "✉" },
    { name: "YouTube", icon: "▶" },
  ];

  return (
    <footer className="w-full bg-[#202020] text-white">

      <div className="max-w-275 mx-auto px-6 pt-12 pb-8">

        {/* FOOTER TOP */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">

          {/* LOGO AND DESCRIPTION */}
          <div className="col-span-2 md:col-span-1">

            <img
              src="/img2/logo-white.png"
              alt="MALhub Logo"
              className="w-42.5 h-auto mb-5 object-contain"
            />

            <p className="text-[12px] leading-[1.6] text-gray-300">
              MALhub is a Nigerian tech training and innovation hub
              founded in Ilorin in 2017 and serving learners,
              entrepreneurs, and partners across Africa and the
              diaspora. We train people, support businesses, and
              partner with organizations to build the next generation
              of African tech talent.
            </p>

          </div>

          {/* LEARN */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">
              Learn
            </h3>

            <ul className="space-y-3 text-[12px] text-gray-300">
              {learnLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-[12px] text-gray-300">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-[12px] text-gray-300">

              {companyLinks.map((item) => (
                <li key={item}>
                  {item === "About Us" ? (
                    <Link to="/about" className="hover:text-white">
                      {item}
                    </Link>
                  ) : item === "Event" ? (
                    <Link to="/news-events" className="hover:text-white">
                      {item}
                    </Link>
                  ) : (
                    <a href="#" className="hover:text-white">
                      {item}
                    </a>
                  )}
                </li>
              ))}

            </ul>
          </div>

          {/* POLICIES */}
          <div>
            <h3 className="text-[14px] font-bold mb-4">
              Policies
            </h3>

            <ul className="space-y-3 text-[12px] text-gray-300">
              {policyLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* NEWSLETTER AND CONTACT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">

          {/* NEWSLETTER */}
          <div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-wrap items-center gap-3"
            >

              <input
                type="email"
                required
                placeholder="Enter you email"
                className="w-65 max-w-full bg-white text-gray-800 rounded-full px-4 py-3 text-[12px] outline-none"
              />

              <button
                type="submit"
                className="border border-white rounded-full px-8 py-2.5 text-[12px] hover:bg-white hover:text-black transition"
              >
                Submit
              </button>

            </form>

            <p className="text-[11px] text-gray-300 mt-4">
              Join our newsletter to stay up to date about us
            </p>

          </div>

          {/* RESOURCES AND CONTACT */}
          <div className="grid grid-cols-2 gap-8">

            <div>
              <h3 className="text-[14px] font-bold mb-4">
                Resources
              </h3>

              <ul className="space-y-3 text-[12px] text-gray-300">
                <li>FAQs</li>
                <li>Co-working Space</li>
                <li>Blog</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-bold mb-4">
                Contact
              </h3>

              <ul className="space-y-3 text-[12px] text-gray-300">
                <li>Email: hello@malhub.org</li>
                <li>Call: +234-8168 953 635</li>
              </ul>
            </div>

          </div>

        </div>

        {/* FOOTER BOTTOM */}
        <div className="border-t border-gray-600 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-5">

          <p className="text-[11px] text-gray-300">
            © 2026 MALhub. All rights reserved.
          </p>

          <div className="flex items-center gap-3">

            {socialLinks.map((social) => (
              <a
                href="#"
                key={social.name}
                aria-label={social.name}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-white text-[#202020] text-[11px] font-bold hover:bg-blue-300 transition"
              >
                {social.icon}
              </a>
            ))}

          </div>

        </div>

      </div>

    </footer>
  );
}
