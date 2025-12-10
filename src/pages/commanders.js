// Tailwind version of Commanders page
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryLeader } from "../useHook/query/useQueryLeader";

const Commanders = () => {
  const {
    data: leadersData,
    isLoading: loading,
    isError,
    error,
  } = useQueryLeader();
  const { t } = useTranslation();
  const [mobileView, setMobileView] = useState(
    typeof window !== "undefined" && window.innerWidth < 768
  );
  console.log("commadeerr", leadersData);

  useEffect(() => {
    const handleResize = () => {
      setMobileView(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Group leadersData by categoryId
  let grouped = {};
  if (leadersData && Array.isArray(leadersData)) {
    leadersData.forEach((item) => {
      if (!grouped[item.categoryId]) {
        grouped[item.categoryId] = {
          category: item.category,
          commanders: [],
        };
      }
      grouped[item.categoryId].commanders.push(item);
    });
  }
  const groupedArr = Object.values(grouped);
  groupedArr.forEach((group) => {
    group.commanders.sort((a, b) => {
      const sectorA = a.sector;
      const sectorB = b.sector;

      const isEmptyA =
        sectorA === "" || sectorA === null || sectorA === undefined;
      const isEmptyB =
        sectorB === "" || sectorB === null || sectorB === undefined;

      if (isEmptyA && !isEmptyB) return -1; // A first
      if (!isEmptyA && isEmptyB) return 1; // B first
      if (isEmptyA && isEmptyB) return 0; // Both empty → equal

      const numA = Number(sectorA);
      const numB = Number(sectorB);

      const isNumA = !isNaN(numA);
      const isNumB = !isNaN(numB);

      // Text comes before numbers
      if (!isNumA && isNumB) return -1;
      if (isNumA && !isNumB) return 1;

      // Both text → alphabetical order
      if (!isNumA && !isNumB) return sectorA.localeCompare(sectorB);

      // Both numbers → ascending
      return numA - numB;
    });
  });

  return (
    <div className=" min-h-screen pb-8">
      <div className="w-full max-w-7xl mx-auto py-6 px-4">
        {/* Header Image Section */}
        <div
          className="bg-[url('/images/features-photos.jpg')] h-[30vh] w-full max-w-6xl mx-auto rounded overflow-hidden shadow-md bg-black bg-center bg-cover mb-6"
          aria-label={t("commandersOfAssamRifles")}
        ></div>

        <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
          {t("commandersOfAssamRifles")}
        </h1>

        {/* Loading State */}
        {loading && (
          <div className="text-center my-8 bg-gray-900 p-10">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            <p className="mt-4 text-gray-200">{t("loadingCommandersData")}</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
            <strong>{t("couldNotLoadData")}</strong>
            <p>{error?.message}</p>
          </div>
        )}

        {/* Commanders Section */}
        {!loading && groupedArr && groupedArr.length > 0
          ? groupedArr.map((section, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-lg shadow-md p-6 mb-6 transition-transform hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-2xl font-semibold border-b border-gray-700 pb-2 mb-4 text-emerald-400">
                  {t(section?.category)}
                </h3>
                {section?.commanders && section?.commanders.length > 0 ? (
                  <div>
                    {section.commanders.map((commander, idx) => (
                      <div
                        key={idx}
                        className="mb-6 pb-6 border-b last:border-none"
                      >
                        {commander?.sector && (
                          <p className="text-lg  p-3 text-emerald-300 font-semibold">
                            {commander?.sector.startsWith("Add")
                              ? commander?.sector
                              : `HQ ${commander?.sector} Sector.`}
                          </p>
                        )}
                        <div className="flex flex-col md:flex-row md:items-center gap-6">
                          <div className="flex-shrink-0 mx-auto md:mx-0">
                            <div className="w-44 h-52 bg-gray-300 border p-2 shadow-sm rounded-lg flex items-center justify-center overflow-hidden">
                              {commander?.image ? (
                                <img
                                  src={commander?.image}
                                  alt={t("commanderImage", {
                                    name: commander?.name,
                                  })}
                                  className="w-full h-full object-cover rounded"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-700 border-dashed border bg-gray-300">
                                  <span>{t("noImage")}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className=" p-4 rounded-lg w-full transition-all">
                            <h4 className="text-xl font-bold text-yellow-400 ">
                              {t(commander?.name)}
                            </h4>
                            <p className="text-lg text-gray-200  pt-4 ">
                              {t(commander?.title)}
                            </p>
                            {/* <p className="text-sm text-gray-200 font-medium mt-2">
                              {t(section?.category)}
                            </p> */}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center bg-gray-200 p-4 rounded border border-dashed text-gray-700">
                    {t("noCommandersInCategory")}
                  </div>
                )}
              </div>
            ))
          : !loading && (
              <div className="bg-gray-200 rounded-lg shadow-md p-8 text-center">
                <h3 className="text-gray-700 text-xl font-semibold mb-2">
                  {t("noCommandersDataAvailable")}
                </h3>
                <p className="text-gray-500">{t("checkBackLater")}</p>
              </div>
            )}
      </div>
    </div>
  );
};

export default Commanders;
