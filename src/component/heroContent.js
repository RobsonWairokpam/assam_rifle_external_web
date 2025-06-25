import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const HeroContent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="bg-black text-white py-16 px-6 md:px-12 flex flex-col  gap-12">
      {/* News Block */}
      <div className="flex flex-1 flex-col align-items-center justify-center">
        <p className="text-yellow-400 uppercase tracking-widest  text-3xl">
          {t("heroesAndAwards")}
          <br />
          <span className="text-yellow-400 text-3xl">―</span>
        </p>
        {/* Static News Items */}
      </div>
      <div className="flex flex-col md:flex-row gap-12 md:px-20">
        {/* Static OUR HEROES block */}
        <div className="flex-1">
          <div className="mt-6 space-y-6">
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md transition hover:shadow-xl">
              <img
                src="/docs/wcmovedimg/our-heros.jpg"
                alt="Our Heros"
                className="w-full h-[400px] object-cover"
              />
              <a className="p-4 cursor-pointer" href="/docs/HEROES.pdf">
                <h3 className="text-xl font-semibold text-white ">
                  {t("OUR HEROES")}
                </h3>
                <p className="text-gray-300 mt-1 text-sm">
                  From:&nbsp;1835-2025
                </p>
                <p className="text-gray-400 mt-1 text-sm italic">
                  {t("heroSummery")}
                </p>
              </a>
            </div>
          </div>
        </div>

        {/* First item from staticNews */}
        <div className="flex-1">
          <div className="mt-6 space-y-6">
            {staticNews.slice(0, 1).map((hero, index) => (
              <div
                key={index}
                className="bg-gray-900  rounded-lg overflow-hidden shadow-md transition hover:shadow-xl"
              >
                <img
                  src={hero.image}
                  alt={t(`${hero.title}`)}
                  className="w-full h-[400px] object-cover object-top"
                />
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => navigate(hero.link)}
                >
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {t(`${hero.title}`)}
                  </h3>
                  <p className="text-gray-300 mt-2 text-sm">
                    {t(`${hero.summary}`)}
                  </p>
                  <p className="text-yellow-300 mt-2 text-sm hover:underline">
                    {t("readMore")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row (2 more Heroes) */}
      <div className="flex flex-col md:flex-row gap-12 md:px-20">
        {staticNews.slice(-2).map((hero, index) => (
          <div key={index} className="flex-1">
            {/* <p className="text-yellow-400 uppercase tracking-widest mb-4">
              Heroes
            </p> */}
            <div className="mt-6 space-y-6">
              <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md transition hover:shadow-xl">
                <img
                  src={hero.image}
                  alt={t(`${hero.title}`)}
                  className="w-full h-[400px] object-cover object-top"
                />
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => navigate(hero.link)}
                >
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {t(`${hero.title}`)}
                  </h3>
                  <p className="text-gray-300 mt-2 text-sm">
                    {t(`${hero.summary}`)}
                  </p>
                  <p className="text-yellow-300 mt-2 text-sm hover:underline">
                    {t("readMore")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroContent;
const staticNews = [
  {
    image: "images/they-did-us-proud.jpg",
    title: "THEY DID US PROUD",
    summary: "heroesAndAwards",
    link: "/honours-and-awards",
  },
  {
    image: "/images/leaders.jpg",
    title: "Press Release",
    summary: "Latest Publication Release",
    link: "/latest-publications",
  },
  {
    image: "/images/press-releases.jpg",
    title: "Leaders",
    summary: "Latest Publication Release",
    link: "/commanders",
  },
];
