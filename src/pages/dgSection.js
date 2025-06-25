import React from "react";

const DGSection = () => {
  const leader = {
    name: "L.G. Vikas Lakhera",
    title: "AVSM, SM",
    tenure: "1 August 2024 - Incumbent",
    image: "/images/dgar24.jpg",
    message:
      "Lt Gen Vikas Lakhera has taken charge as the new director general of the Assam Rifles, succeeding Lt Gen PC Nair. Commissioned into the 4 SIKH LI of the Indian Army in 1990, Lakhera has extensive experience in the northeastern region. A postgraduate from Defence Service Staff College, Wellington, and an alumnus of the Royal College of Defence Studies, London, he has held various command and staff roles. Previously, he served as additional director general military operations. His accolades include the Ati Vishisht Seva Medal and Sena Medal.",
  };

  return (
    <div className="bg-transparent min-h-screen py-8">
      <div className="max-w-screen-xl mx-auto px-4 md:mt-4">
        {/* Header Image Section */}
        {/* <div
          className="bg-[url('/images/features-photos.jpg')] w-full max-w-6xl mx-auto h-[300px] rounded overflow-hidden shadow-sm bg-cover bg-center mb-8"
          // style={{
          //   backgroundImage: "url('/images/features-photos.jpg')",
          // }}
          aria-label="Director General's Assam Rifles"
        ></div> */}

        {/* Card Section */}
        <div className="bg-gray-300 shadow-md rounded-lg max-w-6xl mx-auto overflow-hidden transition duration-300 hover:shadow-lg p-2 md:p-10">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Director General's Assam Rifles
          </h1>

          <div className="flex flex-col items-center">
            {/* Image */}
            <div className="max-w-[300px] w-full border border-gray-300 p-1 bg-white rounded overflow-hidden shadow mb-6  ">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Text Info */}
            <div className="text-center max-w-2xl">
              <h4 className="text-xl font-semibold text-blue-900 mb-1">
                {leader.name}
              </h4>
              <p className="text-gray-700 mb-1">{leader.title}</p>
              <p className="text-gray-700 mb-4">{leader.tenure}</p>

              <p className="text-gray-800 text-justify leading-7">
                {leader.message}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGSection;
