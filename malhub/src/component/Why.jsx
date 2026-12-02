
const Why = () => {
  const reasons = [
    {
      number: '01',
      title: 'Trusted Information',
      description: 'We provide reliable news, updates, and information to keep our audience informed.',
    },
    {
      number: '02',
      title: 'Community Impact',
      description: 'We highlight stories, opportunities, and initiatives that make a positive difference in our communities.',
    },
    {
      number: '03',
      title: 'Fresh Updates',
      description: 'We keep our audience connected with relevant news, events, and important developments.',
    },
    {
      number: '04',
      title: 'People First',
      description: 'We believe in sharing voices, celebrating achievements, and creating meaningful connections.',
    },
  ];

  return (
    <section className="bg-black text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left Section */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">

            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">
              The MALhub Advantage
            </p>

            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
              Why Choose MALhub.
            </h2>

            <p className="mt-6 text-neutral-400 leading-relaxed">
              MALhub connects people with information, stories,
              opportunities, and events that matter.
            </p>

          </div>

          {/* Right Section */}
          <div className="lg:col-span-7 divide-y divide-neutral-800 border-t border-b border-neutral-800">

            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="py-8 sm:py-10 flex flex-col sm:flex-row gap-6 sm:gap-10"
              >

                <div className="text-sm font-mono text-neutral-500 pt-1">
                  [{reason.number}]
                </div>

                <div>
                  <h3 className="text-xl font-bold uppercase mb-3">
                    {reason.title}
                  </h3>

                  <p className="text-neutral-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default Why;
