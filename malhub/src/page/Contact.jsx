
function Contact() {
  const contactInfo = [
    {
      number: "01",
      title: "Office Address",
      details: (
        <>
          No. 1, Civil Service Road,
          <br />
          G.R.A., Ilorin, Kwara State.
        </>
      ),
    },
    {
      number: "02",
      title: "Working Hours",
      details: (
        <>
          9:00AM - 6:00PM: Monday - Friday
          <br />
          10:00AM - 4:00PM: Saturdays
          <br />
          Sunday - Special Demand
        </>
      ),
    },
    {
      number: "03",
      title: "Contact Details",
      details: (
        <>
          <a href="tel:+2348168953635" className="hover:text-[#41469B]">
            +234-8168 953 635
          </a>
          <br />
          <a href="mailto:hello@malhub.org" className="hover:text-[#41469B]">
            hello@malhub.org
          </a>
        </>
      ),
    },
  ];

  return (
    <main className="bg-[#F8F8FA] pt-24">

      {/* CONTACT HERO */}
      <section
        className="relative mx-auto flex min-h-[280px] max-w-[1035px] items-center overflow-hidden rounded-b-xl bg-cover bg-center px-8 sm:px-10"
        style={{
          backgroundImage: "url('/img2/contact-banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#303568]/75"></div>

        <div className="relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
            Get In Touch
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-lg text-white/90">
            We would love to hear from you. Get in touch with MALhub.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION CARDS */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#41469B]">
              Our Contact Information
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Connect With MALhub
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {contactInfo.map((info) => (
              <div
                key={info.number}
                className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#41469B]/10 font-bold text-[#41469B]">
                  {info.number}
                </span>

                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  {info.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {info.details}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* LOCATION MAP */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Find Our Office
            </h2>

            <p className="mt-2 text-gray-600">
              Visit us at our office in Ilorin, Kwara State.
            </p>
          </div>

          <div className="h-[400px] w-full overflow-hidden rounded-xl shadow-sm">
            <iframe
              title="MALhub Office Location"
              src="https://maps.google.com/maps?q=1%20Civil%20Service%20Road%2C%20Ilorin%2C%20Kwara%20State&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Contact;
