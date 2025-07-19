import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryArRecruitments } from "../useHook/query/useQueryArRecruitment";

const JoinAssamRifles = () => {
  const {
    data: arData,
    isLoading: arIsLoading,
    isError: arIsError,
    error: arError,
  } = useQueryArRecruitments();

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
        >
          {" "}
          {t("latest")} {t("Notifications")} / {t("recruitment")}
        </div>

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
              {arData?.rData?.rData?.map((news, index) => (
                <div
                  key={index}
                  className="border-b border-gray-700  pb-4 cursor-pointer hover:underline text-start"
                  // onClick={() => navigate(`/ar-recruitment-pdf-viewer/${news?.CONTENT_ID}`)}
                  onClick={() =>
                    window.open(
                      `/ar-recruitment-pdf-viewer/${news?.CONTENT_ID}`,
                      "_blank"
                    )
                  }
                >
                  {/* <h3
                      className={`${textlg} font-semibold  text-[#0b2e1d] dark:text-gray-300`}
                    >
                      {news?.subject !== "NA" ? news.subject : "No Title"}
                    </h3>
                    <p
                      className={`${textsm} text-[#0b2e1d] dark:text-gray-300`}
                    >
                      {news?.date_uploaded}
                    </p> */}
                  <li
                    className={`text-base  text-[#0b2e1d] dark:text-gray-300 mt-2`}
                  >
                    {t(news?.SUBJECT)}
                  </li>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinAssamRifles;
