import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const ConnectingARSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="bg-black text-white border-t border-white/20 py-16 px-6 md:px-12 flex flex-col gap-12">
      {/* Header */}
      <div className="text-center">
        <p className="text-yellow-400 uppercase tracking-widest text-3xl">
          {t("connectingArTittle")}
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
              className="w-full h-[400px] object-cover object-top"
            />
            <div
              className="p-4 cursor-pointer"
              onClick={() => navigate(item.link)}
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

export default ConnectingARSection;

const staticNews = [
  {
    image: "../../images/assam-rifles-with-people.jpg",
    title: "assamRiflesWithPeople",
    description: "publicSupport",
    link: "/public-support",
  },
  {
    image: "../../images/vendor-presentation.jpg",
    title: "vendorPresentation",
    description: "vendorPresentation",
    link: "/vendor-presentation",
  },
  {
    image: "../../images/join-assam-rifles.jpg",
    title: "joinAssamRifles",
    description: "onlineForm",
    descLink: "https://www.assamrifles.gov.in/onlineapp/",
    link: "/join-assam-rifles",
  },
  {
    image: "../../images/veterans.png",
    title: "veterans",
    description: "aresa",
    link: "/aresa",
  },
];
