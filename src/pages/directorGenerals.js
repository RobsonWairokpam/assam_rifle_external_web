import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryDirectorGenerals } from "../useHook/query/useQueryDirectorGeneral";

const GeneralImage = ({ src, alt, name }) => {
  const [hasError, setHasError] = useState(false);
  const { t } = useTranslation();
  const isMissing = !src;

  if (isMissing || hasError) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400 text-sm p-4">
        <div className="text-2xl">📷</div>
        {t("noImageAvailable")}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || name}
      loading="lazy"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover  object-top"
      // className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  );
};

const DirectorGenerals = () => {
  const { t } = useTranslation();
  const {
    data: generals,
    isLoading: loading,
    isError: error,
  } = useQueryDirectorGenerals();

  console.log("Gnenenenenenenen", generals);

  const fallbackLeaders = [
    {
      name: "Mr HG Bartly",
      title: "CIE, IP",
      tenure: "17 Sep 1947 - 14 Aug 1948",
      image: "/images/generals1.jpg",
    },
  ];

  const leadersToDisplay = generals?.length ? generals : fallbackLeaders;

  return (
    // <div className="flex flex-col min-h-screen bg-gradient-to-r from-[#97907b] via-[#bac0c4] to-[#d8c497]">
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="max-w-6xl w-full mx-auto  py-8">
          <div className="w-full mb-8 rounded-xl overflow-hidden shadow-lg">
            <img
              src="/images/director-generals.jpg"
              alt={t("directorGeneralsBanner")}
              loading="lazy"
              className="w-full h-[480px] object-cover object-center bg-center"
            />
          </div>
          <div className="bg-gray-200 p-4">
            <h1 className="text-4xl font-bold text-center text-[#0b2e1d] mb-8 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#294278]">
              {t("Director Generals")}
            </h1>

            <div className="flex-1 flex flex-col">
              {loading ? (
                <div className="w-full text-center my-10">
                  <div className="flex flex-col justify-center items-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
                    <p className="text-gray-900">{t("loading")}</p>
                  </div>
                </div>
              ) : error ? (
                <>
                  <div className="bg-gray-700 text-red-400 p-4 rounded-md text-center mb-8">
                    {error} {t("usingLocalData")}
                  </div>
                  <LeaderGrid leaders={leadersToDisplay} />
                </>
              ) : (
                <LeaderGrid leaders={leadersToDisplay} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const LeaderGrid = ({ leaders }) => {
  const parseStartDate = (tenure) => {
    if (!tenure || typeof tenure !== "string") return new Date(0);
    const [startStr] = tenure.split(" - ");
    const start = new Date(startStr.trim());
    return isNaN(start.getTime()) ? new Date(0) : start;
  };

  const sortedLeaders = [...leaders].sort(
    (a, b) => parseStartDate(b.tenure) - parseStartDate(a.tenure) // or reverse for newest first
  );
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-8 mb-8">
      {sortedLeaders.map((leader, index) => (
        <div
          key={index}
          className="relative overflow-hidden  bg-white shadow-xl group transition-transform duration-300  hover:shadow-2xl"
        >
          <div className="w-full h-[300px] overflow-hidden relative">
            <div className="w-full h-full">
              <GeneralImage
                src={leader.THUMBNAIL_PATH}
                alt={leader.CAPTION}
                name={leader.CAPTION}
              />
            </div>
            {/* <div className="absolute inset-0 bg-gradient-to-b from-gray-200 via-transparent to-black opacity-70" /> */}
            <div className="absolute bottom-0 w-full p-2 bg-gray-700/50 text-bgOffWhite z-10">
              <h6 className="text-base font-bold m-0">{leader.CAPTION}</h6>
              <p className="text-sm ">{leader.DESCRIPTION}</p>
              <span className="inline-block   text-bgOffWhite text-xs px-2 py-1 rounded-full font-semibold">
                {leader.TENURE}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DirectorGenerals;
