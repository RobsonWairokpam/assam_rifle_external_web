import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useQueryVisitTrack } from "../useHook/query/useQueryVisitTrack";

const Footer = () => {
  const { t } = useTranslation();
  const { data } = useQueryVisitTrack();
  const totalVisitor = data?.rData?.rData[0]?.VISIT_COUNT ?? "NA";
  const lastEntryDate = data?.rData?.rData[0]?.ENTRY_DATE_TIME
    ? new Date(data.rData.rData[0].ENTRY_DATE_TIME).toLocaleDateString("en-GB")
    : "NA";

  return (
    <footer id="footer" className="w-full text-white">
      {/* Marquee Section */}
      <div
        id="horinews"
        className="flex items-center justify-between h-[60px] w-full px-2 bg-white/30 mt-0"
      >
        <img
          src="https://assamrifles.gov.in/english/IMAGES/FREQUENT/sigsSmall.gif"
          alt={t("leftLogo")}
          className="hidden sm:block h-10 w-auto"
        />

        <marquee
          behavior="scroll"
          direction="left"
          scrollAmount="6"
          className="flex  items-center text-yellow-400 text-sm font-bold h-[50px] whitespace-nowrap w-full sm:text-base md:text-lg"
        >
          {t("recordBranchCoord")}: {t("assamRiflesHelpline")} 18003453649.{" "}
          {t("servicePensionEnquiry")}
          {t("grievanceRedressalEmail")}{" "}
          <span className="text-yellow-400">
            {" "}
            {t("covidSafetyMessage")} {t("azadiKaAmritMahotsav")}
          </span>
        </marquee>

        <img
          src="https://assamrifles.gov.in/english/IMAGES/FREQUENT/sigsSmall.gif"
          alt={t("rightLogo")}
          className="hidden sm:block h-10 w-auto"
        />
      </div>

      {/* Navigation Section */}
      <div className="bg-black w-full py-2 px-4 flex flex-col md:flex-row md:justify-between">
        <div className="flex flex-wrap justify-center md:justify-start gap-2 text-center">
          <Link
            to="/"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("home")}
          </Link>
          <span className="text-gray-500">|</span>
          <Link
            to="/contact"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("contact")}
          </Link>
          <span className="text-gray-500">|</span>
          <Link
            to="https://www.townscript.com/e/assam-rifles-hm-2024"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("websitePolicy")}
          </Link>
          <span className="text-gray-500">|</span>
          <Link
            to="/site-map"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("siteMap")}
          </Link>
        </div>

        <div className="text-center mt-2 md:mt-0 text-gray-400 text-xs md:text-sm">
          <span id="visitCounter">
            {t("visitCount")}: {totalVisitor} {t("lastUpdated")} {lastEntryDate}
          </span>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="flex flex-col items-center justify-center bg-black border-t border-white/20 py-3 text-center text-sm shadow-[0px_-2px_8px_rgba(0,0,0,0.2)]">
        <div>
          &copy; 2025 {t("sourceDotCom")} {t("allRightsReserved")}
        </div>
        <div>{t("maintainedBy")} ARSU</div>
      </div>
    </footer>
  );
};

export default Footer;
