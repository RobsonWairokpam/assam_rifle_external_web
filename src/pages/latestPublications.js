// latest data (Tailwind version)
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryPublication } from "../useHook/query/useQueryPublication";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Latestdata() {
  //   const dispatch = useDispatch();
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { data, isLoading, error, isError } = useQueryPublication();
  const savedLanguage = sessionStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const pressReleaseLang = data?.filter((item) => {
    if ( savedLanguage === "hi") {
      return item?.LANGUAGE === "hi";
    } else {
      return item?.LANGUAGE === "en";
    }
  });

  const formatDate = (date) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(date).toLocaleDateString("en-IN", options);
  };

  //   const { data = [], error = null } = useSelector(state => state.data || {});

  return (
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen ">
      {/* Header Image */}
      {/* <div
        className="bg-[url('/images/pressRelease.jpg')] w-full h-[380px] bg-cover bg-center bg-no-repeat"
        // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
      ></div> */}

      {/* Page Content */}
      <div className="container mt-5 md:mt-10 mx-auto bg-bgOffWhite py-8 ">
        <div className="flex justify-center">
          <h1 className="text-4xl font-bold mb-8 text-gray-800">
            {t("Operational Achievement")}
          </h1>
        </div>

        {/* isLoading Spinner */}
        {isLoading ? (
          <div className="w-full text-center my-10">
            <div className="flex flex-col justify-center items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
              <p className=" text-[#0b2e1d] dark:text-gray-300">
                {t("loading")}
              </p>
            </div>
          </div>
        ) : isError ? (
          <>{error?.message}</>
        ) : pressReleaseLang && pressReleaseLang?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
            {[...pressReleaseLang]
              ?.sort((a, b) => {
                const dateA = new Date(a?.DATE_UPLOADED ?? 0).getTime();
                const dateB = new Date(b?.DATE_UPLOADED ?? 0).getTime();
                return dateB - dateA; // latest first
              })
              ?.map((item) => (
                <div
                  className="bg-gray-300 rounded-lg shadow hover:shadow-md transition-all h-full flex flex-col justify-between"
                  key={item?.CONTENT_ID || Math.random().toString()}
                >
                  <div className="p-4 flex flex-col h-full">
                    <div className="mb-2 text-right text-sm text-gray-700">
                      {formatDate(item?.DATE_UPLOADED)}
                    </div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">
                      {item?.SUBJECT ? (
                        <p
                          onClick={() =>
                            window.open(
                              `/press-release-deatials/${item?.CONTENT_ID}`,
                              "_blank"
                            )
                          }
                          className="text-indigo-600 hover:underline cursor-pointer"
                          target="_self"
                          rel="noopener noreferrer"
                        >
                          {item?.SUBJECT || t("noTitleAvailable")}
                        </p>
                      ) : (
                        <span>{item?.SUBJECT || t("noTitleAvailable")}</span>
                      )}
                    </h5>
                    <div className="text-sm text-gray-700 mt-auto">
                      {item?.DETAILS ? (
                        <p>
                          {item?.DETAILS?.length > 100
                            ? `${item?.DETAILS.substring(0, 100)}...`
                            : item?.DETAILS}
                        </p>
                      ) : (
                        <p>{t("noDescriptionAvailable")}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center my-8">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
              {t("noDataAvailable")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Latestdata;
