import React from "react";
import { useTranslation } from "react-i18next";

const WARB = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto  w-full py-6">
      <div className="mb-8  min-w-[90%] md:min-w-[70%]  p-5 md:p-10 ">
        {/* Hero Banner */}
        <div
          className="h-48 md:h-[400px] bg-[url('/images/WARB1.jpg')] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg mb-4 md:mb-6"
          aria-label={t("Warb.warbBannerAlt")}
        />

        {/* Main Heading */}
        <h1 className="text-2xl md:text-4xl font-bold text-center text-yellow-400 mb-6 md:mb-8 relative">
          {t("Warb.warbTitle")}
          <span className="block h-1 w-16 md:w-24 bg-[#3b5998] mx-auto mt-2"></span>
        </h1>

        {/* Content Section */}
        <div className="rounded-lg p-4 md:p-6 shadow-sm bg-gray-700">
          <p className="text-sm md:text-lg text-emerald-400 my-4 md:my-6 leading-relaxed text-justify">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {t("Warb.warbIntro")}
          </p>

          <p className="text-sm md:text-lg text-gray-200 mb-4 md:mb-6 leading-relaxed text-justify">
            {t("Warb.warbApexBody")}
            <br />
            {t("Warb.warbApexBodyA")}
            <br />
            {t("Warb.warbApexBodyB")}
            <br />
            {t("Warb.warbApexBodyC")}
          </p>

          <p className="text-sm md:text-lg text-emerald-400 mb-4 md:mb-6 leading-relaxed text-justify">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
            {t("Warb.warbCurrent")}
          </p>

          <h4 className="text-lg md:text-xl font-semibold text-center text-yellow-400 my-4 md:my-6">
            {t("Warb.warbDetailsTitle")}
          </h4>

          {/* First Table */}
          <div className="w-full overflow-x-auto mb-6 md:mb-10">
            <table className=" w-full border border-gray-300 text-xs md:text-base">
              <thead className="text-gray-200">
                <tr>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.serial")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.designation")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.cwo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.swo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.dwo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbTableHeaders.remarks")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* ...existing table rows... */}
                {[
                  ["(a)", "ar", "01", "03", "13"],
                  ["(b)", "bsf", "01", "07", "27"],
                  ["(c)", "cisf", "02", "05", "46"],
                  ["(d)", "crpf", "01", "10", "37"],
                  ["(e)", "itbp", "01", "05", "19"],
                  ["(f)", "ssb", "00", "02", "14"],
                  ["", "warbTotal", "06", "32", "156"],
                ].map(([serial, key, cwo, swo, dwo], i) => (
                  <tr key={i} className="text-gray-200">
                    <td className="border px-2 md:px-4 py-2">{serial}</td>
                    <td className="border px-2 md:px-4 py-2">
                      {t(`Warb.warbForces.${key}`)}
                    </td>
                    <td className="border px-2 md:px-4 py-2">{cwo}</td>
                    <td className="border px-2 md:px-4 py-2">{swo}</td>
                    <td className="border px-2 md:px-4 py-2">{dwo}</td>
                    <td className="border px-2 md:px-4 py-2"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm md:text-lg text-emerald-400 mb-2 md:mb-4 leading-relaxed text-justify">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{" "}
            {t("Warb.warbLocationDetails")}
          </p>

          {/* Second Table */}
          <div className="w-full overflow-x-auto mb-2 md:mb-4">
            <table className=" w-full border text-xs md:text-base">
              <thead className="text-gray-200">
                <tr>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbLocationTableHeaders.cwo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbLocationTableHeaders.swo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbLocationTableHeaders.dwo")}
                  </th>
                  <th className="px-2 md:px-4 py-2 border">
                    {t("Warb.warbLocationTableHeaders.remarks")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* ...existing table rows... */}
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
                  <tr key={i} className="text-gray-200">
                    <td className="border px-2 md:px-4 py-2 align-top">
                      {cwo}
                    </td>
                    <td className="border px-2 md:px-4 py-2 align-top">
                      {swo}
                    </td>
                    <td className="border px-2 md:px-4 py-2 align-top">
                      {dwo}
                    </td>
                    <td className="border px-2 md:px-4 py-2 align-top"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WARB;
