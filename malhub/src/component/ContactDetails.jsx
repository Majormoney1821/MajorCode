
import { Link } from "react-router-dom";

function ContactDetails() {
  return (
    <section className="bg-[#F5F6FA] px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-xl bg-white p-8 shadow-sm md:flex-row">

        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#41469B]">
            Get in Touch
          </p>

          <h2 className="text-2xl font-bold text-[#222222]">
            Have a Question?
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Contact MALhub for enquiries, partnerships, and more information.
          </p>
        </div>

        <Link
          to="/contact"
          className="rounded-md bg-[#41469B] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#303568]"
        >
          Contact Us →
        </Link>

      </div>
    </section>
  );
}

export default ContactDetails;
