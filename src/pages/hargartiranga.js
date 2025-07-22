import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryHarGharTiranga } from "../useHook/query/useQueryHarGharTiranga";

const HarGharTiranga = () => {
  const { t } = useTranslation();
  const { data, error, isError, isLoading } = useQueryHarGharTiranga();


  return (
    <div className="py-10 min-h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-extrabold text-blue-900 mb-8 text-center tracking-tight drop-shadow-sm">
          {t("harGharTiranga")}
        </h1>
        {isLoading ? (
          <div className="w-full h-96 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-500 text-lg">{t("loading")}</p>
            </div>
          </div>
        ) : isError ? (
          <div className="w-full h-96 flex items-center justify-center text-red-600 text-lg">
            {error?.message || t("Something went wrong")}
          </div>
        ) : data ? (
          <div className="bg-white rounded-xl shadow-lg p-6   grid grid-cols-12 gap-4">
            {data?.map((e, index) => (
              <div key={index} className="col-span-12 md:col-span-6 bg-bgOffWhite lg:col-span-3">
                <video width="100%" height="auto" controls>
                  <source
                    src={e?.src}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>
                <p>{e.originalTitle}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-96 flex items-center justify-center text-gray-600 text-lg">
            {t("No valid image found.")}
          </div>
        )}
      </div>
    </div>
  );
};

export default HarGharTiranga;
