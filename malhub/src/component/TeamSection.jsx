
import React from "react";

// TEAM MEMBERS
const teamMembers = [
  {
    name: "Kehinde Kamaldeen",
    role: "Cofounder, Chief Operation Officer",
    image: "/img2/Kamal.png",
  },
  {
    name: "Abubakar Sadiq Bello - PMP, CBAP",
    role: "Co-founder and Strategic Advisor",
    image: "/img2/Abubakar.png",
  },
  {
    name: "Jaiyeola Hawau",
    role: "Senior Manager - Virtual Programs",
    image: "/img2/Hawau.png",
  },
  {
    name: "Akolade Omiyale",
    role: "Project Manager",
    image: "/img2/Drey.png",
  },
  {
    name: "Olumo Babatunde",
    role: "Senior Manager - On-site Programs",
    image: "/img2/Olumoh.png",
  },
  {
    name: "Ibikunle Adedayo",
    role: "Social Lead Strategist",
    image: "/img2/IBK.png",
  },
];

function TeamSection() {
  return (
    <section className="bg-white w-full py-16">

      <div className="max-w-[1050px] mx-auto px-5">

        {/* HEADING */}
        <h2 className="text-center text-2xl md:text-3xl font-bold text-[#202344] mb-10">
          The People Behind MALhub
        </h2>

        {/* TEAM MEMBERS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {teamMembers.map((member, index) => (

            <div
              key={index}
              className="bg-[#fafafa] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >

              {/* MEMBER IMAGE */}
              <div className="w-full aspect-[4/5] bg-[#d9f3fc]">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />

              </div>

              {/* MEMBER INFORMATION */}
              <div className="p-3">

                <h3 className="text-sm font-bold text-gray-900">
                  {member.name}
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {member.role}
                </p>

               
                <div className="flex gap-2 mt-3">

                  <a
                    href="#"
                    className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs font-bold hover:bg-blue-700"
                  >
                    in
                  </a>

                  <a
                    href="#"
                    className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-xs font-bold hover:bg-black"
                  >
                    X
                  </a>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default TeamSection;
