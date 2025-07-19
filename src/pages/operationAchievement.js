import React from "react";
import { useQueryARNews } from "../useHook/query/useQueryARNews";
import { useTranslation } from "react-i18next";

const OperationAchievement = () => {

  const {data:arData, isLoading:arIsLoading, isError:arIsError,error:arError}= useQueryARNews();

  const { t } = useTranslation();

  return (
    <div className="bg-transparent min-h-screen py-10 px-2 md:px-2 lg-px-10">
      <div className="max-w-screen-xl mx-auto px-4 md:mt-4 h-[100%] bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg p-6">
        {/* Header Image Section */}
        <div
          className=" text-4xl font-bold text-[#0b2e1d] dark:text-white mb-4 text-center"
          // style={{
          //   backgroundImage: "url('/images/features-photos.jpg')",
          // }}
         
        > {t("opAcheivement")}</div>

        {/* Card Section */}
       {arIsLoading ? (
            <div className="w-full text-center my-10">
              <div className="flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
                <p className=" text-[#0b2e1d] dark:text-gray-300">
                  {t("loading")}
                </p>
              </div>
            </div>
          ) : arIsError ? (
            <>{arError?.message}</>
          ) : (
            <div className="mt-6 px-3 space-y-6 h-full ">
              <div
                className="leading-none h-full "
                // className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
              >
                {arData?.rData?.newsList?.map((news, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-800 py-2 cursor-pointer text-start hover:underline"
                    onClick={() => window.open(news?.navigate_url, "_blank")}
                  >
                    <h3
                      className={` font-semibold text-[#0b2e1d] dark:text-white text-xl`}
                    >
                      {news?.details !== "NA" ? news?.details : "No Title"}
                    </h3>
                    <p
                      className={` text-[#0b2e1d] dark:text-gray-400 text-sm`}
                    >
                      {news?.date_uploaded}
                    </p>
                    <p
                      className={`dark:text-gray-300 text-[#0b2e1d] mt-2 text-base`}
                    >
                      {news?.subject}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};

export default OperationAchievement;
