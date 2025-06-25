import React, { useRef } from "react";
import { useQueryARNews } from "../useHook/query/useQueryARNews";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ARNewsContent = () => {
  const { data, isLoading, isError, error } = useQueryARNews();
  const navigate = useNavigate();
  const { t } = useTranslation();
   const marqueeRef = useRef(null);
  return (
    <section className="bg-black text-white py-16 px-6 md:px-12 flex flex-col md:flex-row gap-12 border-t border-white/20">
      {/* News Block */}
      {/* Mission Statement */}
      <div className="flex flex-1 flex-col align-items-center justify-center">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
          {t("news")} 
          {/* <span className="text-yellow-400">―</span> */}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          AR &nbsp; News
          <br />
          Update <br />
          <span className="text-yellow-400">―</span>
        </h1>
        <p
          onClick={() => navigate("/ar-news")}
          className="text-yellow-400 text-lg font-semibold mt-4 cursor-pointer hover:text-emerald-400  hover:underline"
        >
          {t("readMore")}
          {/* <FaArrowRight className="transition-transform duration-200 group-hover:translate-x-1" /> */}
        </p>

        {/* Static News Items */}
      </div>{" "}
      <div className="flex-1 md:px-20">
        <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-4">
          {t("latest")}
        </p>
        {isLoading ? (
          <div className="w-full text-center my-10">
            <div className="flex flex-col justify-center items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
              <p className="text-gray-500">{t("loading")}</p>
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
              className=" text-[clamp(0.75rem,1.5vw,1rem)]"
              // className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
            >
            {data?.rData?.newsList?.map((news, index) => {
              return (
                <div
                  key={index}
                  className="border-b  border-gray-700 pb-4 cursor-pointer  hover:underline text-start"
                  onClick={() => {
                    window.open(news?.navigate_url, "_blank");
                  }}
                >
                  <h3 className="text-xl font-semibold text-white">
                    {news?.subject !== "NA" ? news?.subject : "No Title"}
                  </h3>
                  <p className="text-sm text-gray-400">{news?.date_uploaded}</p>
                  <p className="text-gray-300 mt-2">{news?.details}</p>
                </div>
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
      </div>{" "}
    </section>
  );
};

export default ARNewsContent;

const staticNews = [
  {
    title: "CBI Cracks Major Cyber Fraud Case",
    date: "May 28, 2025",
    summary:
      "CBI successfully dismantled a large-scale cyber fraud ring operating across multiple states.",
  },
  {
    title: "New Training Program for Officers",
    date: "May 15, 2025",
    summary:
      "CBI launches an advanced training module focused on digital forensics and cybercrime prevention.",
  },
  {
    title: "Inter-State Operation Nets Key Suspect",
    date: "April 30, 2025",
    summary:
      "Joint operation led to the arrest of a fugitive involved in high-profile economic offences.",
  },
];
