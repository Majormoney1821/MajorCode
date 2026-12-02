
function NewsFooter() {
  return (
    <footer className="bg-[#202020] px-6 py-14 text-white md:px-10">

      <div className="mx-auto max-w-[1400px]">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">

          {/* MALhub Description */}
          <div>
            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white text-3xl">
                ✦
              </div>

              <div>
                <h2 className="text-3xl font-bold">MALhub</h2>
                <p className="text-xs">Create. Build. Develop.</p>
              </div>

            </div>

            <p className="text-sm leading-5 text-gray-200">
              MALhub is a Nigerian tech training and innovation hub –
              founded in Ilorin in 2017 and serving learners,
              entrepreneurs, and partners across Africa and the
              diaspora. We train people, support businesses, and
              partner with organizations to build the next generation
              of African tech talent.
            </p>
          </div>

          {/* Relearn */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Relearn</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>Frontend Coding</li>
              <li>Data Analyst</li>
              <li>Product Design</li>
              <li>Cybersecurity</li>
              <li>Graphic Design</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Quick Links</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>Tech Skills</li>
              <li>Physical Bootcamp</li>
              <li>Innovation Hub</li>
              <li>Startups</li>
              <li>Become a Mentor</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Company</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>About Us</li>
              <li>Become a Tech Whiz</li>
              <li>Careers</li>
              <li>Affiliate</li>
              <li>Event</li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Policies</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>Terms and Conditions</li>
              <li>Refund Policy</li>
              <li>Privacy and Policy</li>
            </ul>
          </div>

        </div>

        {/* Newsletter and Other Links */}
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-5">

          {/* Newsletter */}
          <div className="md:col-span-3">

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-4 sm:flex-row"
            >

              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 w-full max-w-md rounded-full border border-gray-300 bg-white px-5 text-gray-900 outline-none"
              />

              <button
                type="submit"
                className="h-12 w-full max-w-[170px] rounded-full border border-white text-white transition hover:bg-white hover:text-black"
              >
                Submit
              </button>

            </form>

            <p className="mt-5 text-sm text-gray-200">
              Join our newsletter to stay up to date about us
            </p>

          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Resources</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>FAQs</li>
              <li>Co-working Space</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold">Contact</h3>

            <ul className="space-y-3 text-sm text-gray-200">
              <li>Email: hello@malhub.org</li>
              <li>Call: +234-8168 953 635</li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-16 border-t border-gray-400 pt-10">

          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <p className="text-sm font-semibold text-gray-200">
              © 2026 MALhub. All rights reserved.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">

              <a href="#" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-black">
                in
              </a>

              <a href="#" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-bold text-black">
                X
              </a>

              <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-black">
                ◎
              </a>

              <a href="mailto:hello@malhub.org" aria-label="Email" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg text-black">
                ✉
              </a>

              <a href="#" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm text-black">
                ▶
              </a>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default NewsFooter;
