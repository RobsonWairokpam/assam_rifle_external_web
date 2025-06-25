import React, { use, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useQueryNews } from "../useHook/query/useQueryNews";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const NewsContent = () => {
  const lang = localStorage.getItem("language");
  const { t } = useTranslation();
  const { data, isLoading, isError, error } = useQueryNews();
  const marqueeRef = useRef(null);

  const navigate = useNavigate();

  return (
    <section className="bg-black text-white py-16 px-6 md:px-12 flex flex-col md:flex-row gap-12 border-t border-white/20">
      {/* News Block */}
      <div className="flex flex-1 flex-col align-items-center justify-center">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
          {/* <span className="text-yellow-400">―</span> */}
          {t("news")}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          News
          <br />
          Update
        </h1>
        <span className="text-yellow-400 text-5xl">―</span>
        <p
          onClick={() => navigate("/news")}
          className="text-yellow-400 text-lg font-semibold mt-4 cursor-pointer hover:text-emerald-400 hover:underline "
        >
          {t("readMore")}
          {/* <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" /> */}
        </p>

        {/* Static News Items */}
      </div>

      {/* Mission Statement */}
      <div className="flex-1 md:px-20">
        <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-4">
          {t("latest")}
        </p>
        {isLoading ? (
          <div className="w-full text-center my-10">
            <div className="flex flex-col justify-center items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
              <p className="text-gray-300">{t("loading")}</p>
            </div>
          </div>
        ) : isError ? (
          <>{error?.message}</>
        ) : (
          <div className="mt-6 space-y-6 max-h-[300px] overflow-auto">
            <marquee
              ref={marqueeRef}
              behavior="scroll"
              direction="up"
              scrollamount="6"
              onMouseOver={() =>
                marqueeRef.current && marqueeRef.current.stop()
              }
              onMouseOut={() =>
                marqueeRef.current && marqueeRef.current.start()
              }
              className="leading-none"
              // className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
            >
              {" "}
              {data?.rData?.newsList?.map((news, index) => {
                return (
                  // <div className="space-y-4 px-4 pt-1 pb-2">
                    <div
                      key={index}
                      className="h-full border-b  border-gray-700 pb-4 cursor-pointer text-start hover:underline "
                      onClick={() => {
                        window.open(news?.navigate_url, "_blank");
                      }}
                    >
                      <h3 className="text-xl font-semibold text-white">
                        {news?.details !== "NA" ? news?.details : "No Title"}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {news?.date_uploaded}
                      </p>
                      <p className="text-gray-300 mt-2">{news?.subject}</p>
                    </div>
                  // </div>
                );
              })}
            </marquee>

            {/* {staticNews.slice(0, 3).map((news, index) => (
            <div key={index} className="border-b border-gray-700 pb-4">
              <h3 className="text-xl font-semibold text-white">{news.title}</h3>
              <p className="text-sm text-gray-400">{news.date}</p>
              <p className="text-gray-300 mt-2">{news.summary}</p>
            </div>
          ))} */}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsContent;
