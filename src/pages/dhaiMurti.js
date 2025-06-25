import React from "react";
import { useTranslation } from "react-i18next";

const DhaiMoorti = () => {
  const { t } = useTranslation();
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 mt-2">
      {/* Hero Banner */}
      {/* <div
        aria-label="Dhai Moorti statue"
        className="h-[50vh] md:h-[30vh] bg-transparent bg-[url('/docs/img-compressed/dhai-moorti.png')] bg-no-repeat bg-center bg-contain rounded-lg  mb-8"
      ></div> */}

      <div
        aria-label="Dhai Moorti statue"
        className="h-[50vh] md:h-[40vh] bg-transparent bg-[url('/images/AR_DhaiMurti.jpg')] bg-no-repeat bg-center bg-contain rounded-lg  mb-8"
      ></div>
      {/* Content Section */}
      <div className=" p-6 rounded-lg shadow-md bg-gray-700 mt-4">
        <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
          {t("dhaiMurti")}
          {/* <span className="absolute -bottom-2 left-0 w-16 h-1 bg-[#3b5998]"></span> */}
        </h1>

        <p className="text-gray-200 text-[1.1rem] md:text-base leading-7 mb-6 text-justify">
          {t("DhaiMurtiPageP1")}
        </p>

        <p className="text-gray-200 text-[1.1rem] md:text-base leading-7 mb-6 text-justify">
          {t("DhaiMurtiPageP2")}
        </p>

        <p className="text-gray-200 text-[1.1rem] md:text-base leading-7 mb-6 text-justify">
          {t("DhaiMurtiPageP3")}
        </p>

        <p className="text-gray-200 text-[1.1rem] md:text-base leading-7 text-justify">
          {t("DhaiMurtiPageP4")}
        </p>
      </div>
    </div>
  );
};

export default DhaiMoorti;
