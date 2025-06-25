import React from "react";
import { useTranslation } from "react-i18next";

const HonoursAndAwards = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex justify-center items-center flex-col px-4 md:px-12 lg:px-20 py-6">
      <div className="md:min-w-[80%]  text-center md:mb-6  ">
        {/* <div
          className=" bg-[url(images/they-did-us-proud.jpg)] w-full h-[400px] bg-gray-900 bg-center bg-no-repeat bg-contain"
          // style={{
          //   backgroundImage: "url(../../../images/they-did-us-proud.jpg)",
          // }}
        ></div> */}
        <div
          className="w-full max-w-4xl h-[400px]  mx-auto bg-[url('/images/they-did-us-proud.jpg')] bg-center bg-no-repeat bg-contain rounded shadow-sm"
          aria-label="They Did Us Proud"
        ></div>
        <h1 className="text-4xl font-bold text-center text-yellow-400 my-6 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#3b5998]">
          {t("honoursAndAwards")}
        </h1>
      </div>
      <div className="md:min-w-[80%] mx-auto px-6 py-5 min-h-screen bg-gray-700">
        <h3 className="text-2xl font-semibold mb-2 text-emerald-400">
          {t("latestAwards")}
        </h3>

        <div className=" bg-opacity-95 shadow-md p-4 rounded-lg">
          {/* Pre-Independence Awards */}
          <h4 className="text-lg font-semibold mb-3 text-gray-200">
            {t("preIndependenceAwards")}
          </h4>
          <div className="overflow-x-auto mb-8">
            <table className=" w-full table-auto border ">
              <thead className="bg-gray-300 text-gray-700">
                <tr>
                  <th className="border px-3 py-2">#</th>
                  <th className="border px-3 py-2">{t("award")}</th>
                  <th className="border px-3 py-2">{t("count")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [1, t("indianOrderOfMerit"), 13],
                  [2, t("indianDistinguishServiceMedal"), 30],
                  [3, t("mentionInDispatches"), 4],
                  [4, t("kingsPoliceMedal"), 11],
                  [5, t("orderOfBritishIndia"), 6],
                  [6, "CIE", 2],
                  [7, t("commanderOfBritishEmpire"), 1],
                  [8, t("memberOfBritishEmpire"), 3],
                  [9, t("militaryCross"), 5],
                  [10, t("barToIndianDistinguishedServiceMedal"), 1],
                  [11, t("britishEmpireMedal"), 6],
                  [12, t("britishEmpireMedalCivDivision"), 1],
                  [13, t("militaryMedal"), 25],
                ].map(([id, name, count]) => (
                  <tr key={id} className="text-sm text-gray-200">
                    <td className="border px-3 py-2">{id}.</td>
                    <td className="border px-3 py-2">{name}</td>
                    <td className="border px-3 py-2">
                      {count.toString().padStart(2, "0")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Post-Independence Awards */}
          <h4 className="text-lg font-semibold mb-3 text-gray-200">
            {t("postIndependenceAwards")}
          </h4>
          <div className="overflow-x-auto">
            <table className=" w-full table-auto border ">
              <thead className="bg-gray-300 text-gray-700">
                <tr>
                  <th className="border px-3 py-2">#</th>
                  <th className="border px-3 py-2">{t("award")}</th>
                  <th className="border px-3 py-2">{t("count")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [1, t("ashokChakra"), 4],
                  [2, "PVSM", 11],
                  [3, t("kirtiChakra"), 33],
                  [4, t("uttamYudhSevaMedal"), 1],
                  [5, t("barToAVSM"), 1],
                  [6, "AVSM", 24],
                  [7, t("virChakra"), 5],
                  [8, t("barToShauryaChakra"), 1],
                  [9, t("shauryaChakra"), 150],
                  [10, t("presidentsPoliceMedalForGallantry"), 14],
                  [11, t("yudhSevaMedal"), 14],
                  [12, t("barToSenaMedalGallantry"), 14],
                  [13, t("senaMedalGallantry"), 382],
                  [14, t("barToSenaMedalDistinguished"), 3],
                  [15, t("senaMedalDistinguished"), 35],
                  [16, t("barToVSM"), 2],
                  [17, "VSM", 100],
                  [18, t("policeMedalForGallantry"), 93],
                  [19, t("mentionInDespatches"), 63],
                  [20, t("presidentsPoliceMedalForDistinguishedService"), 21],
                  [21, t("policeMedalForMeritoriousService"), 705],
                  [22, t("primeMinisterMedalForLifeSaving"), 7],
                  [23, t("jeevanRakshaPadak"), 1],
                  [24, t("governorsGoldMedal"), 2429],
                  [25, t("governorsSilverMedal"), 2966],
                  [26, t("atiUtkrishtSevaPadak"), 182],
                  [27, t("utkrishtSevaPadak"), 187],
                  [28, t("ashadaranAasuchanaKaushaltaPadak"), 6],
                  [29, t("coasCommendationCard"), 1077],
                  [30, t("vcoasCommendationCard"), 16],
                  [31, t("gocInCECCommendationCard"), 1148],
                  [32, t("dgarCommendationCard"), 9775],
                  [33, t("coasUnitCitation"), 28],
                  [34, t("gocInCECUnitAppreciation"), 38],
                  [35, t("governorsUnitCitation"), 17],
                  [36, t("governorsUnitAppreciation"), 24],
                  [37, t("gocInCNCCommendationCard"), 47],
                  [38, t("gocInCECUnitCitation"), 31],
                ].map(([id, name, count]) => (
                  <tr key={id} className="text-sm text-gray-200">
                    <td className="border px-3 py-2">{id}.</td>
                    <td className="border px-3 py-2">{name}</td>
                    <td className="border px-3 py-2">{count}</td>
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

export default HonoursAndAwards;
