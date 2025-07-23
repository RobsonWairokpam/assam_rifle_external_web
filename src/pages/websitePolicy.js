import React from "react";
import { useTranslation } from "react-i18next";

const WebsitePolicy = () => {
  const { t, i18n } = useTranslation();

  return (
    <div
      className={`max-w-6xl mx-auto px-4 py-6 font-sans ${
        i18n.language === "hi" ? "font-['Arial']" : ""
      }`}
    >
      {/* Hero Banner */}
      {/* <div
        className="bg-[url('/images/WARB1.jpg')] w-full h-96 bg-cover bg-center rounded-lg shadow-md mb-6"
        // style={{ backgroundImage: "url('/images/WARB1.jpg')" }}
        aria-label={t("Warb.warbBannerAlt")}
      /> */}

      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-8 relative">
        {t("webPolicy")}
        <span className="block h-1 w-24 bg-[#3b5998] mx-auto mt-2"></span>
      </h1>

      {/* Content Section */}
      <div className="bg-gray-200 p-4 text-gray-800 text-justify">
        <h2 className="py-2">
          <u className="text-xl py-2 font-semibold"> {t("terms&condition")}</u>
        </h2>
        <p>{t("webpolicyP1")}</p>

        <div className="py-2">
          <h2 className="py-2">
            <u className="text-xl py-2 font-semibold"> {t("copyrightPolicy")}</u>
          </h2>
          <p>{t("webpolicyP2")}</p>
        </div>
        <div className="py-2">
          <h2 className="py-2">
            <u className="text-xl py-2 font-semibold"> {t("privacyPolicy")}</u>
          </h2>
          <p>{t("webpolicyP3")}</p>
        </div>
        <div className="py-2">
          <h2 className="py-2">
            <u className="text-xl py-2 font-semibold" >  {t("hyperlinkPolicy")}</u>
          </h2>
          <h3>{/* <u>Links to external websites/websites</u> */}</h3>
          <p>{t("webpolicyP1")}</p>
        </div>
      </div>
    </div>
  );
};

export default WebsitePolicy;
