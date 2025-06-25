import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const DiscoverySection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="bg-black text-white py-16 px-6 md:px-12 flex flex-col gap-12">
      {/* Header */}
      <div className="text-center">
        <p className="text-yellow-400 uppercase tracking-widest text-3xl">
          {t("discoveryTitle")}
        </p>
        <span className="text-yellow-400 text-3xl">―</span>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:px-20">
        {staticNews.map((item, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition"
          >
            <img
              src={item.image}
              alt={t(`${item.title}`)}
              className="w-full h-[400px] object-fill object-top"
            />
            <div
              className="p-4 cursor-pointer"
              onClick={() => {
                if (item.navigate) {
                  navigate(item.navigate);
                } else {
                  window.open(item.link);
                }
              }}
            >
              <h3 className="text-xl font-semibold text-white mb-1">
                {t(`${item.title}`)}
              </h3>
              {/* <p className="text-gray-300 text-sm">{item.summary}</p> */}
              <p className="text-yellow-300 text-sm mt-2 hover:underline">
               {t("readMore")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiscoverySection;

const staticNews = [
  {
    image: "/docs/wcmovedimg/procurement.jpg",
    title: "procurement",
    // summary: "Honours and Awards",
    link: "https://eprocure.gov.in/cppp/tendersearch/cpppdata",
    navigate: "",
  },
  {
    image: "/images/ar-in-sport.jpg",
    title: "arInSports",
    // summary: "Latest Publication Release",
    link: "/docs/AR_Sports/Sports Achievement 2023.pdf",
  },
  {
    image: "/images/cyber-crime-portal.jpg",
    title: "cyberCrimePortal",
    // summary: "Career and Enrolment Information",
    link: "https://cybercrime.gov.in/",
  },
  {
    image: "/images/g20.jpg",
    title: "G20",
    // summary: "AR's Work with the Public",
    link: "https://www.g20.in/en/index.html",
  },
];
