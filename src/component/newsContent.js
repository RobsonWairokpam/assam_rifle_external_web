import React, { useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useQueryNews } from "../useHook/query/useQueryNews";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AiOutlineForward, AiOutlineRight } from "react-icons/ai";
import { useSelector } from "react-redux";
import {
  getTextSizeFor2xl,
  getTextSizeForbase,
  getTextSizeForsm,
  getTextSizeForxl,
} from "../utils/textSize";
import { useQueryPublication } from "../useHook/query/useQueryPublication";

const NewsContent = () => {
  const { t } = useTranslation();
  const { data, isLoading, isError, error } = useQueryNews();
  console.log("faaa", data);
  const {
    data: publicationdata,
    isLoading: publicationIsLoading,
    error: publicationError,
    isError: publicationIsError,
  } = useQueryPublication();
  const marqueeRef = useRef(null);
  const marqueeRefAcheivement = useRef(null);
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);
  const textxl = getTextSizeForxl(textSize);
  const text2xl = getTextSizeFor2xl(textSize);
  const textsm = getTextSizeForsm(textSize);

  const navigate = useNavigate();

  return (
    <section className=" dark:bg-gray-800 py-10 px-4 md:px-4 flex flex-col md:flex-row gap-12 border-t border-white/20">
      <div className="grid grid-cols-12 gap-4">
        {/* News Section */}
        <div className=" dark:bg-gray-800 flex-1 col-span-12 md:col-span-12 bg-bgOffWhite lg:col-span-3 border">
          <div className="flex flex-row items-center justify-between p-2 px-3  bg-blue-900">
            <p className="text-gray-200 font-semibold text-xl  tracking-widest">
              {t("latest")} {t("news")}
            </p>
            {/* <AiOutlineForward className="text-white" /> */}
            <AiOutlineRight
              className="text-white cursor-pointer "
              onClick={() => navigate("/news")}
            />
          </div>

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
          ) : (
            <div className="mt-6 px-3 space-y-6 max-h-[300px] overflow-auto scrollbar-hide">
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
                className="leading-none max-h-[300px] overflow-auto scrollbar-hide"
              >
                {[...data]
                  ?.sort((a, b) => {
                    const dateA = new Date(a?.date_uploaded ?? 0).getTime();
                    const dateB = new Date(b?.date_uploaded ?? 0).getTime();
                    return dateB - dateA; // latest first
                  })
                  ?.slice(0, 10)
                  ?.map((news, index) => {
                    const handleClick = () => {
                      if (news?.navigate_url) {
                        window.open(news.navigate_url, "_blank");
                      } else if (news?.attachments?.length > 0) {
                        // Look for first PDF attachment
                        const pdfAttachment = news.attachments.find((att) =>
                          att?.file_data?.startsWith("JVBER")
                        );

                        if (pdfAttachment) {
                          const base64 = pdfAttachment.file_data;
                          const byteCharacters = atob(base64);
                          const byteNumbers = Array.from(byteCharacters).map(
                            (char) => char.charCodeAt(0)
                          );
                          const byteArray = new Uint8Array(byteNumbers);
                          const blob = new Blob([byteArray], {
                            type: "application/pdf",
                          });
                          const blobUrl = URL.createObjectURL(blob);

                          window.open(blobUrl, "_blank");

                          // Optional: revoke blob URL later (after delay or on unmount)
                          // setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
                        }
                      }
                    };

                    return (
                      <div
                        key={index}
                        className="border-b border-gray-800 py-2 cursor-pointer text-start hover:underline"
                        onClick={handleClick}
                      >
                        <h3
                          className={` font-semibold text-[#0b2e1d] dark:text-white ${textxl}`}
                        >
                          {news?.details !== "NA" ? news?.details : "No Title"}
                        </h3>
                        <p
                          className={` text-[#0b2e1d] dark:text-gray-400 ${textsm}`}
                        >
                          {news?.date_uploaded}
                        </p>
                        <p
                          className={`dark:text-gray-300 text-[#0b2e1d] mt-2 ${textBase}`}
                        >
                          {news?.subject}
                        </p>
                      </div>
                    );
                  })}
              </marquee>
            </div>
          )}
        </div>
        {/* History Section */}
        <div className="col-span-12 md:col-span-12 lg:col-span-6 bg-bgOffWhite">
          <div className="flex flex-1 flex-col align-items-center  max-h-[450px] overflow-auto text-justify p-4">
            <h6
              className={`text-[#0b2e1d]   font-bold leading-tight  ${text2xl} `}
            >
              {t("historyTitle")}
              {/* <span className="text-yellow-400">―</span> */}
            </h6>
            <br />
            <p
              className={` tracking-widest text-[#0b2e1d] dark:text-gray-400 ${textBase} `}
            >
              {/* <span className="text-yellow-400">―</span> */}
              {t("historyParagraph1")} &nbsp;
              <span
                className={`text-blue-400 hover:underline cursor-pointer ${textBase}`}
                onClick={() => navigate("/history")}
              >
                {t("readMore")}...
              </span>
            </p>

            {/* Static News Items */}
          </div>{" "}
        </div>
        {/* Latest News Section */}
        <div className=" dark:bg-gray-800 flex-1 col-span-12 md:col-span-12 bg-bgOffWhite lg:col-span-3 border">
          <div className="flex flex-row items-center justify-between p-2 px-3 bg-blue-900">
            <p className="text-gray-200 font-semibold text-xl  tracking-widest">
              {t("opAcheivement")}
            </p>
            <AiOutlineRight
              className="text-white cursor-pointer "
              // onClick={() => navigate("/operation-achievement")}
              onClick={() => navigate("/latest-publications")}
            />
          </div>

          {/* {isLoading ? (
            <div className="w-full text-center my-10">
              <div className="flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
                <p className=" text-[#0b2e1d] dar:text-gray-300">
                  {t("loading")}
                </p>
              </div>
            </div>
          ) : isError ? (
            <>{error?.message}</>
          ) : ( */}
          {/* {arIsLoading ? (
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
            <div className="mt-6 px-3 space-y-6 max-h-[300px] overflow-auto scrollbar-hide">
              <marquee
                ref={marqueeRefAcheivement}
                behavior="scroll"
                direction="up"
                scrollamount="6"
                onMouseOver={() =>
                  marqueeRefAcheivement.current &&
                  marqueeRefAcheivement.current.stop()
                }
                onMouseOut={() =>
                  marqueeRefAcheivement.current &&
                  marqueeRefAcheivement.current.start()
                }
                className="leading-none max-h-[300px] overflow-auto scrollbar-hide"
                // className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
              >
                {arData?.rData?.newsList?.map((news, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-800 py-2 cursor-pointer text-start hover:underline"
                    onClick={() => window.open(news?.navigate_url, "_blank")}
                  >
                    <h3
                      className={` font-semibold text-[#0b2e1d] dark:text-white ${textxl}`}
                    >
                      {news?.details !== "NA" ? news?.details : "No Title"}
                    </h3>
                    <p
                      className={` text-[#0b2e1d] dark:text-gray-400 ${textsm}`}
                    >
                      {news?.date_uploaded}
                    </p>
                    <p
                      className={`dark:text-gray-300 text-[#0b2e1d] mt-2 ${textBase}`}
                    >
                      {news?.subject}
                    </p>
                  </div>
                ))}
              </marquee>
            </div>
          )} */}

          {publicationIsLoading ? (
            <div className="w-full text-center my-10">
              <div className="flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
                <p className=" text-[#0b2e1d] dark:text-gray-300">
                  {t("loading")}
                </p>
              </div>
            </div>
          ) : publicationIsError ? (
            <>{publicationError?.message}</>
          ) : (
            <div className="mt-6 px-3 space-y-6 max-h-[300px] overflow-auto scrollbar-hide">
              <marquee
                ref={marqueeRefAcheivement}
                behavior="scroll"
                direction="up"
                scrollamount="6"
                onMouseOver={() =>
                  marqueeRefAcheivement.current &&
                  marqueeRefAcheivement.current.stop()
                }
                onMouseOut={() =>
                  marqueeRefAcheivement.current &&
                  marqueeRefAcheivement.current.start()
                }
                className="leading-none max-h-[300px] overflow-auto scrollbar-hide"
                // className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
              >
                {[...publicationdata]
                  ?.sort((a, b) => {
                    const dateA = new Date(a?.DATE_UPLOADED ?? 0).getTime();
                    const dateB = new Date(b?.DATE_UPLOADED ?? 0).getTime();
                    return dateB - dateA; // latest first
                  })
                  ?.slice(0, 10)
                  .map((publication, index) => (
                    <div
                      key={index}
                      className={`border-b border-gray-800 py-2 cursor-pointer text-start hover:underline
                    `}
                      onClick={() =>
                        window.open(
                          `/press-release-deatials/${publication?.CONTENT_ID}`,
                          "_blank"
                        )
                      }
                      // onClick={() => {
                      //   if (publication?.navigate_url) {
                      //     window.open(publication.navigate_url, "_blank");
                      //   }
                      // }}
                    >
                      <h3
                        className={` font-semibold text-[#0b2e1d] dark:text-white ${textxl}`}
                      >
                        {publication?.SUBJECT || t("noTitleAvailable")}
                      </h3>
                      <p
                        className={` text-[#0b2e1d] dark:text-gray-400 ${textsm}`}
                      >
                        {publication?.DATE_UPLOADED || t("noDataAvailable")}
                      </p>
                      {/* <p
                      className={`dark:text-gray-300 text-[#0b2e1d] mt-2 ${textBase}`}
                    >
                      {publication?.DETAILS || t("noDetailsAvailable")}
                    </p> */}
                    </div>
                  ))}
              </marquee>
            </div>
          )}
          {/* )} */}
        </div>
      </div>
    </section>
  );
};

export default NewsContent;
