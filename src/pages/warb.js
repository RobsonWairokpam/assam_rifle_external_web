import React from "react";
import { useTranslation } from "react-i18next";

const WARB = () => {
  const { t, i18n } = useTranslation();

  return (
    <div
      className={`max-w-6xl mx-auto px-4 py-6 font-sans ${
        i18n.language === "hi" ? "font-['Arial']" : ""
      }`}
    >
      {/* Hero Banner */}
      <div
        className="bg-[url('/images/WARB1.jpg')] w-full h-96 bg-cover bg-center rounded-lg shadow-md mb-6"
        // style={{ backgroundImage: "url('/images/WARB1.jpg')" }}
        aria-label={t("Warb.warbBannerAlt")}
      />

      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-yellow-400 mb-8 relative">
        {t("Warb.warbTitle")}
        <span className="block h-1 w-24 bg-[#3b5998] mx-auto mt-2"></span>
      </h1>

      {/* Content Section */}
      <div className=" rounded-lg p-6 shadow-sm bg-gray-700">
        <p className="text-base md:text-lg text-emerald-400 my-6 leading-relaxed text-justify">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{t("Warb.warbIntro")}
        </p>

        <p className="text-base md:text-lg text-gray-200 mb-6 leading-relaxed text-justify">
          {t("Warb.warbApexBody")}
          <br />
          {t("Warb.warbApexBodyA")}
          <br />
          {t("Warb.warbApexBodyB")}
          <br />
          {t("Warb.warbApexBodyC")}
        </p>

        <p className="text-base md:text-lg text-emerald-400 mb-6 leading-relaxed text-justify">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
          {t("Warb.warbCurrent")}
        </p>

        <h4 className="text-xl font-semibold text-center text-yellow-400 my-6">
          {t("Warb.warbDetailsTitle")}
        </h4>

        {/* First Table */}
        <div className="overflow-auto mb-10">
          <table className="w-full border border-gray-300 text-sm md:text-base">
            <thead className=" text-gray-200">
              <tr>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.serial")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.designation")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.cwo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.swo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.dwo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbTableHeaders.remarks")}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["(a)", "ar", "01", "03", "13"],
                ["(b)", "bsf", "01", "07", "27"],
                ["(c)", "cisf", "02", "05", "46"],
                ["(d)", "crpf", "01", "10", "37"],
                ["(e)", "itbp", "01", "05", "19"],
                ["(f)", "ssb", "00", "02", "14"],
                ["", "warbTotal", "06", "32", "156"],
              ].map(([serial, key, cwo, swo, dwo], i) => (
                <tr
                  key={i}
                  className={i % 2 === 0 ? "text-gray-200" : "text-gray-200"}
                >
                  <td className="border px-4 py-2">{serial}</td>
                  <td className="border px-4 py-2">
                    {t(`Warb.warbForces.${key}`)}
                  </td>
                  <td className="border px-4 py-2">{cwo}</td>
                  <td className="border px-4 py-2">{swo}</td>
                  <td className="border px-4 py-2">{dwo}</td>
                  <td className="border px-4 py-2"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-base md:text-lg text-emerald-400 mb-4 leading-relaxed text-justify">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
          {t("Warb.warbLocationDetails")}
        </p>

        {/* Second Table */}
        <div className="overflow-auto mb-4">
          <table className="w-full border  text-sm md:text-base">
            <thead className=" text-gray-200">
              <tr>
                <th className="px-4 py-2 border">
                  {t("Warb.warbLocationTableHeaders.cwo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbLocationTableHeaders.swo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbLocationTableHeaders.dwo")}
                </th>
                <th className="px-4 py-2 border">
                  {t("Warb.warbLocationTableHeaders.remarks")}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "ADG AR HQ DGAR, Shillong.",
                  "Manipur (Dy IG AR HQ IGAR South, Mantripukhri)",
                  "Manipur: Churachandpur (Comdt 36 AR), Senapati (Comdt 22 AR), Bishenpur (Comdt 9 AR), Chandel (Comdt 21 AR), Imphal East & West (Comdt 4 AR)",
                ],
                [
                  "",
                  "Nagaland (DIG HQ 5 Sector AR, Kohima)",
                  "Nagaland: Kohima (Comdt 1 AR), Tuensang (Comdt 28 AR), Mokokchung (Comdt 23 AR), Dimapur (Comdt 43 AR)",
                ],
                [
                  "",
                  "Mizoram (DIG HQ 23 Sector AR, Aizwal)",
                  "Mizoram: Lunglei (Comdt 3 AR), Aizwal (Comdt 2 AR)",
                ],
                ["", "", "Tripura: Dhalai (Comdt 29 AR)"],
              ].map(([cwo, swo, dwo], i) => (
                <tr
                  key={i}
                  className={i % 2 === 0 ? "text-gray-200" : "text-gray-200"}
                >
                  <td className="border px-4 py-2 align-top">{cwo}</td>
                  <td className="border px-4 py-2 align-top">{swo}</td>
                  <td className="border px-4 py-2 align-top">{dwo}</td>
                  <td className="border px-4 py-2 align-top"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WARB;
