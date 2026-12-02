
import React from "react";

const partners = [
  { name: "AfriLabs", image: "/img2/afrilabs.png" },
  { name: "Amazon", image: "/img2/amazon.png" },
  { name: "Namecheap", image: "/img2/namecheap.png" },
  { name: "FiberOne", image: "/img2/fiberone.png" },
  { name: "Flutterwave", image: "/img2/flutterwave.png" },
  { name: "Google", image: "/img2/google.png" },
  { name: "Ingressive", image: "/img2/ingressive.png" },
  { name: "ISN Hubs", image: "/img2/isnhubs.png" },
  { name: "UK Tech Hub", image: "/img2/uktechhub.png" },
  { name: "Paystack", image: "/img2/paystack.png" },
  { name: "Partner", image: "/img2/partner4.png" },
  { name: "Plat Technologies", image: "/img2/plat.png" },
  { name: "Shopify", image: "/img2/shopify.png" },
  { name: "LearnZearn", image: "/img2/learnzearn.png" },
  { name: "Zoho", image: "/img2/zoho.png" },
  { name: "DICE", image: "/img2/dice.png" },
  { name: "MTN", image: "/img2/mtn.png" },
  { name: "Partner", image: "/img2/partner5.png" },
];

export default function TrustedBy() {
  return (
    <section className="w-full bg-[#E6F6FC] py-20 px-5">

      <div className="max-w-[850px] mx-auto">

        <h2 className="text-center text-[22px] md:text-[24px] font-bold text-[#202344] mb-14">
          Trusted by
        </h2>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-x-7 gap-y-12 items-center justify-items-center">

          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center w-full h-[45px]"
            >
              <img
                src={partner.image}
                alt={partner.name}
                title={partner.name}
                className="max-w-[105px] max-h-[35px] object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
