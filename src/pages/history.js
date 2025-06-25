import React from "react";
import { useTranslation } from "react-i18next";

const History = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 min-h-screen bg-gray-700 my-5">
      {/* Hero Banner */}
      <div className="h-[380px] mb-8 rounded-lg overflow-hidden shadow-md">
        <img
          src="../../images/historybanner.png"
          alt={t("historyBannerAlt")}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Section */}
      <div className="px-4">
        {/* Main Heading */}
        <h1 className="text-4xl font-bold text-center text-yellow-400 mb-8 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#3b5998]">
          {t("historyTitle")}
        </h1>

        {/* Paragraph 1 */}
        <p className="text-base md:text-lg leading-7 text-justify text-gray-300 mb-6">
          {t("historyParagraph1")}
        </p>

        {/* Side Image */}
        <div className="float-right max-w-sm ml-6 mb-4 shadow-md rounded-lg overflow-hidden sm:max-w-xs sm:ml-4 sm:mb-4 sm:float-none sm:mx-auto">
          <img
            src="../../images/historybanner1.png"
            alt={t("historySideImageAlt")}
            loading="lazy"
            className="w-full h-auto"
          />
        </div>

        {/* Paragraphs 2 & 3 */}
        <p className="text-base md:text-lg leading-7 text-justify text-gray-300 mb-6">
          {t("historyParagraph2")}
        </p>
        <p className="text-base md:text-lg leading-7 text-justify text-gray-300 mb-6">
          {t("historyParagraph3")}
        </p>

        {/* Highlighted Text */}
        <p className="text-base md:text-lg font-semibold text-gray-300 mb-6">
          {t("historyHighlight")}
        </p>
      </div>
    </div>
  );
};

export default History;
