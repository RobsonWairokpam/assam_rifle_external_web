import React from "react";
import { useTranslation } from "react-i18next";

const UseInfoContent = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-black text-white py-16 px-6 md:px-12 flex flex-col md:flex-row gap-12 border-t border-white/20">
      {/* News Block */}
      <div className="flex flex-1 flex-col align-items-center justify-center">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
          {/* <span className="text-yellow-400">―</span> */}
           {t("info")}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Usefull
          <br />
          Info
          <br />
          <span className="text-yellow-400">―</span>
        </h1>
      

        {/* Static News Items */}
      </div>

      {/* Mission Statement */}
      <div className="flex-1 md:px-20">
        <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-4">
          {t("latest")}
        </p>
        <div className="mt-6 space-y-6">
          <div className="p-2 overflow-auto max-h-[280px] text-start">
            <a
              href="/docs/covid/covid information book.pdf"
              className="block no-underline hover:text-yellow-400 text-[19px] text-white mb-2 hover:underline"
            >
              {t("covidInfoBook")}
            </a>

            <div className="mb-2 text-gray-400">
              {t("assamRiflesHelpline")} - 18003453649.{" "}
              {t("servicePensionEnquiry")}
            </div>

            <a
              href="/docs/covid/DDQ 1 Apr 2018 260418.pdf"
              className="block no-underline hover:text-yellow-400 text-[19px] text-white mb-2 hover:underline"
            >
              {t("trainsDDQ")}
            </a>

            <a
              href="/docs/covid/Tourist Places NE.pdf"
              className="block no-underline hover:text-yellow-400 text-[19px] text-white mb-2 hover:underline"
            >
              {t("northEastTourismContacts")}
            </a>

            <a
              href="/docs/policy/Assam_Rifles_Regulation_english.pdf"
              className="block text-[19px] hover:text-yellow-400 no-underline text-white mb-2 hover:underline"
            >
              {t("arRegulation")}
            </a>

            <div className="text-gray-400">
              {t("assamRiflesHelpline")} - {t("recruitmentRallyEnquiry")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseInfoContent;
