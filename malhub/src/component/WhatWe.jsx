
import services from '../Data/services';

const WhatWe = () => {
  return (
    <section
      id="what-we-do"
      className="bg-black text-white border-b border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">
              Our Services
            </p>

            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight">
              What We Do.
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-neutral-400 leading-relaxed">
            Discover our services, programmes, and opportunities
            designed to help people learn, grow, and connect.
          </p>

        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-neutral-800">

          {services.map((product) => (

            <div
              key={product.index}
              className="group border-r border-b border-neutral-800 bg-black hover:bg-neutral-950 transition-colors"
            >

              {/* Service Image */}
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-8 sm:p-10">

                <div className="flex items-center justify-between mb-8">

                  <span className="text-sm text-neutral-500">
                    [{product.index}]
                  </span>

                  <span className="text-white">
                    &#8599;
                  </span>

                </div>

                <h3 className="text-2xl font-bold uppercase tracking-wide mb-4">
                  {product.title}
                </h3>

                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
                  {product.description}
                </p>

                <p className="text-sm text-neutral-300 mb-6">
                  {product.extra}
                </p>

                {/* Tags Mapping */}
                <div className="flex flex-wrap gap-2">

                  {product.tags.map((tag) => (

                    <span
                      key={tag}
                      className="text-xs uppercase tracking-wider px-3 py-2 border border-neutral-800 text-neutral-400 group-hover:border-neutral-600"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default WhatWe;
