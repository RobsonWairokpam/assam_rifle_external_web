import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AiOutlineRight } from "react-icons/ai";
import { useSelector } from "react-redux";
import {
  getTextSizeForbase,
  getTextSizeForlg,
  getTextSizeForsm,
  getTextSizeForxl,
} from "../utils/textSize";
import { useQueryArRecruitments } from "../useHook/query/useQueryArRecruitment";

const ARNewsContent = () => {
  const { data, isLoading, isError, error } = useQueryArRecruitments();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const marqueeRef = useRef(null);
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);
  const textxl = getTextSizeForxl(textSize);
  const textlg = getTextSizeForlg(textSize);
  const textsm = getTextSizeForsm(textSize);
  const savedLanguage = localStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const recruitmentLang = data?.filter((item) => {
    if (savedLanguage === "hi") {
      return item?.LANGUAGE === "hi";
    } else {
      return item?.LANGUAGE === "en";
    }
  });
  return (
    <section className="text-white py-10 px-4 md:px-4 border-t border-white/20">
      <div className=" mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
        {/* Left Section: Featured Article */}
        <div className="md:col-span-8 bg-bgOffWhite ">
          <div className="bg-blue-900  overflow-hidden shadow-md hover:shadow-xl transition">
            {/* <img
              src="/images/join-assam-rifles.jpg"
              alt={t(`joinAssamRifles`)}
              className="w-full h-[420px] object-cover object-center"
            />{" "} */}
            <img
              src="/images/icons/rect.jpg"
              alt={t(`joinAssamRifles`)}
              className="w-full h-[420px] object-cover object-center"
            />

            <div
              className="p-2 flex md:justify-around flex-col md:flex-row"
              // className="p-2 cursor-pointer"
              // onClick={() => navigate("/join-assam-rifles")}
            >
              <a
                href="https://www.assamrifles.gov.in/onlineapp/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${textxl}  cursor-pointer  font-semibold text-yellow-300 mb-1 hover:text-yellow-400 `}
              >
                {t(`joinAssamRifles`)}
              </a>
              <a
                href="https://cdn.digialm.com/EForms/configuredHtml/1258/96378/login.html"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-yellow-200 ${textlg} mt-1 hover:underline  hover:text-yellow-400 cursor-pointer`}
              >
                {t("Call Letter - For DDV, DME/RME")}
              </a>
              {/* <p className="text-gray-300 text-sm">{item.summary}</p> */}
              {/* <p
                onClick={() =>
                  window.open(
                    `https://cdn4.digialm.com//OnlineAssessment/index.html?1258@@M577`,
                    "_blank"
                  )
                }
                className={`text-yellow-200 ${textsm} mt-1 hover:underline`}
              >
                {t("CBT Exam Admit Card")}
              </p> */}
            </div>
          </div>
        </div>

        {/* Right Section: Latest News */}
        <div className="md:col-span-4 border bg-bgOffWhite ">
          <div className="flex flex-row items-center justify-between p-2 px-3  bg-blue-900">
            <p
              className={`text-gray-200 font-semibold  tracking-widest ${textxl}`}
            >
              {t("latest")} {t("Notifications")} / {t("recruitment")}
            </p>
            {/* <AiOutlineForward className="text-white" /> */}
            <AiOutlineRight
              className="text-white cursor-pointer "
              onClick={() => navigate("/join-assam-rifles")}
            />
          </div>

          {isLoading ? (
            <div className="w-full text-center my-10">
              <div className="flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
                <p className="text-gray-500">{t("loading")}</p>
              </div>
            </div>
          ) : isError ? (
            <div className="w-full text-center text-gray-700 my-10">
              <div className="flex flex-col justify-center items-center">
                {error?.message}
              </div>
            </div>
          ) : recruitmentLang && recruitmentLang?.length > 0 ? (
            <div className="h-[340px] px-4 overflow-hidden relative">
              <marquee
                ref={marqueeRef}
                behavior="scroll"
                direction="up"
                scrollamount="4"
                onMouseOver={() => marqueeRef.current?.stop()}
                onMouseOut={() => marqueeRef.current?.start()}
                className="text-[clamp(0.75rem,1.1vw,1rem)] space-y-4 h-[340px] min-[300px]:"
              >
                {[...recruitmentLang]
                  ?.sort((a, b) => {
                    const dateA = new Date(a?.DATE ?? 0).getTime();
                    const dateB = new Date(b?.DATE ?? 0).getTime();
                    return dateB - dateA; // latest first
                  })
                  ?.slice(0, 10)
                  ?.map((news, index) => (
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
                      <p
                        className={`${textBase}  text-[#0b2e1d] dark:text-gray-300 mt-2 hover:underline`}
                      >
                        {t(news?.SUBJECT)}
                      </p>
                      <p
                        className={` text-[#0b2e1d] dark:text-gray-400 ${textsm}`}
                      >
                        {news?.DATE}
                      </p>
                    </div>
                  ))}
              </marquee>
            </div>
          ) : (
            <div className="w-full h-[300px] flex items-center justify-center text-gray-600 text-lg">
              {t("noDataAvailable")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ARNewsContent;
