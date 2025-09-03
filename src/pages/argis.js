import React from "react";
import { useTranslation } from "react-i18next";

const ARGIS = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto  w-full py-6">
      <div className="mb-8  min-w-[90%] md:min-w-[70%]  p-5 md:p-10 ">
        <div
          className=" bg-[url('/images/ARGIS1.jpg')] h-[400px] bg-cover bg-center bg-no-repeat rounded-lg shadow-md mb-6"
          // style={{ backgroundImage: "url('/images/ARGIS1.jpg')" }}
          aria-label={t("Argis.argisBannerAlt")}
        />

        <h1 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-8 relative">
          {t("Argis.argisTitle")}
          <span className="absolute bottom-[-0.5rem] left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#3b5998]" />
        </h1>

        <div className=" text-start p-6 rounded-lg shadow bg-gray-700">
          <p className="text-base  md:text-2xl leading-7 text-emerald-400 mb-6">
            {t("Argis.argisIntro")}
          </p>

          <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-200">
            <p>{t("Argis.argisObjectives.obj1")}</p>
            <p>{t("Argis.argisObjectives.obj2")}</p>
            <p>{t("Argis.argisObjectives.obj3")}</p>
          </ul>

          <p className="text-base  md:text-2xl leading-7 text-emerald-400 mb-6">
            {t("Argis.argisSubscription")}
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="table-auto w-full border border-gray-300">
              <thead className="text-gray-200">
                <tr>
                  <th className="p-3 border">
                    {t("Argis.argisTableHeaders.serial")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisTableHeaders.category")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisTableHeaders.subscription")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisTableHeaders.benefit")}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-gray-200">
                  <td className="p-3 border">(a)</td>
                  <td className="p-3 border">
                    {t("Argis.argisCategories.officers")}
                  </td>
                  <td className="p-3 border">5000/- pm</td>
                  <td className="p-3 border">80 Lakh</td>
                </tr>
                <tr className="text-gray-200">
                  <td className="p-3 border">(b)</td>
                  <td className="p-3 border">
                    {t("Argis.argisCategories.jcoOr")}
                  </td>
                  <td className="p-3 border">2500/- pm</td>
                  <td className="p-3 border">40 Lakh</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-base  md:text-2xl leading-7 text-emerald-400 mb-6">
            {t("Argis.argisOTTB")}
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="table-auto w-full border border-gray-300">
              <thead className="text-gray-200">
                <tr>
                  <th className="p-3 border">
                    {t("Argis.argisOTTBHeaders.service")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisOTTBHeaders.rate")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {["10", "20", "30", "35", "40"].map((yrs, idx) => (
                  <tr key={idx} className="text-gray-200">
                    <td className="p-3 border">{yrs} years and above</td>
                    <td className="p-3 border">{16800 * (idx + 1)}/-</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-base  md:text-2xl leading-7 text-emerald-400 mb-6">
            {t("Argis.argisPRISDocs")}
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="table-auto w-full border border-gray-300">
              <thead className="text-gray-200">
                <tr>
                  <th className="p-3 border">
                    {t("Argis.argisPRISHeaders.serial")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisPRISHeaders.category")}
                  </th>
                  <th className="p-3 border">
                    {t("Argis.argisPRISHeaders.amount")}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className=" text-gray-200">
                  <td className="p-3 border">(i)</td>
                  <td className="p-3 border">
                    {t("Argis.argisCategories.officers")}
                  </td>
                  <td className="p-3 border">3 Lakh</td>
                </tr>
                <tr className=" text-gray-200">
                  <td className="p-3 border">(ii)</td>
                  <td className="p-3 border">JCOs</td>
                  <td className="p-3 border">2 Lakh</td>
                </tr>
                <tr className=" text-gray-200">
                  <td className="p-3 border">(iii)</td>
                  <td className="p-3 border">OR</td>
                  <td className="p-3 border">1 Lakh</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* <!-- Continue converting remaining sections in the same format --> */}

          <ul className="list-none mt-8 space-y-3 text-gray-800">
            <li>
              <a
                href="/docs/ARGIS/ARGIS1.pdf"
                className="hover:underline text-indigo-400 hover:text-indigo-500"
              >
                {t("Argis.argisLinks.argis")}
              </a>
            </li>
            <li>
              <a
                href="/docs/ARGIS/HBA.pdf"
                className="hover:underline text-indigo-400 hover:text-indigo-500"
              >
                {t("Argis.argisLinks.hba")}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ARGIS;
