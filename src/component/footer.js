import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useQueryVisitTrack } from "../useHook/query/useQueryVisitTrack";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { useSelector } from "react-redux";
import { getTextSizeForbase } from "../utils/textSize";

const Footer = () => {
  const { t } = useTranslation();
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);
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
        className="flex items-center justify-between h-[35px] w-full px-2 bg-black/30 mt-0"
      >
        <img
          src="https://assamrifles.gov.in/english/IMAGES/FREQUENT/sigsSmall.gif"
          alt={t("leftLogo")}
          className="hidden sm:block h-6 w-auto"
        />

        <marquee
          behavior="scroll"
          direction="left"
          scrollAmount="6"
          className="flex  items-center text-yellow-400 text-sm  h-[50px] whitespace-nowrap w-full sm:text-sm md:text-sm"
        >
          {t("recordBranchCoord")}: {t("assamRiflesHelpline")} 18003453649.{" "}
          {t("servicePensionEnquiry")}
          {t("grievanceRedressalEmail")}{" "}
          <span className="text-yellow-400 text-sm">
            {" "}
            {t("covidSafetyMessage")} {t("azadiKaAmritMahotsav")}
          </span>
        </marquee>

        <img
          src="https://assamrifles.gov.in/english/IMAGES/FREQUENT/sigsSmall.gif"
          alt={t("rightLogo")}
          className="hidden sm:block h-6 w-auto"
        />
      </div>

      {/*Quick Links*/}
      <div className=" px-4 flex flex-col  bg-gray-800 border-t border-white/20 py-3 text-center text-sm shadow-[0px_-2px_8px_rgba(0,0,0,0.2)]">
        <div className="flex flex-col md:flex-row lg:flex-row justify-center md:justify-between lg:md:justify-between  w-full pb-3">
          <div className="text-xl"> {t("Quick links")}</div>
          <div className="flex gap-4 text-white text-xl">
            <a
              href="https://www.facebook.com/share/1B9ZZHmfSq"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 rounded-full p-2 shadow hover:scale-110 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com/official_dgar"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white rounded-full p-2 shadow hover:scale-110 transition"
            >
              {/* <FaTwitter /> */}
              <RiTwitterXFill />
            </a>
            <a
              href="https://www.instagram.com/official_dgar/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-pink-500 rounded-full p-2 shadow hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@theassamriflessentinelsofn2275"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-red-600 rounded-full p-2 shadow hover:scale-110 transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4">
          {items.map((item, index) => (
            <div className="col-span-12 md:col-span-3 lg:col-span-2 bg-bgOffWhite text-black rounded-lg p-3">
              <a
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textBase} overflow-auto text-center text-sky-900 hover:underline `}
              >
                {t(item.label)}
              </a>
            </div>
          ))}
        </div>
      </div>
      {/* Navigation Section */}

      <div className="bg-gray-800  w-full py-2 px-4 flex flex-col md:flex-row md:justify-center">
        <div className="flex flex-wrap justify-center md:justify-center gap-2 text-center">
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
          <a
            href="https://www.townscript.com/e/assam-rifles-hm-2024"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("websitePolicy")}
          </a>
          {/* <span className="text-gray-500">|</span>
          <Link
            to="/site-map"
            className="text-white text-sm hover:text-red-600 font-bold px-1"
          >
            {t("siteMap")}
          </Link> */}
        </div>
      </div>

      {/* Copyright Section */}
      <div className="grid grid-cols-12 w-full px-4 bg-gray-800 border-t border-white/20 py-3 text-center text-sm shadow-[0px_-2px_8px_rgba(0,0,0,0.2)]">
        <div className=" col-span-12 md:col-span-3 flex flex-col  items-center md:items-start justify-center gap-1">
          <div>{t("web_oned_provided")}</div>
          <div>{t("lastUpdated")} : 21/07/2025</div>
        </div>
        <div className="col-span-12 md:col-span-6 text-center mt-2 md:mt-0 text-gray-400 text-xs md:text-sm">
          <span id="visitCounter">
            {t("website_visitor")}: {totalVisitor}
          </span>
        </div>{" "}
        <div className=" col-span-12 flex flex-col md:col-span-3 items-center md:items-end  justify-center gap-1">
          <div>{t("ar_maintain_by")}</div>
          <div> CSOC, DGAR</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
const items = [
  {
    path: "https://indianarmy.nic.in/",
    label: "Indian Army",
    external: true,
  },
  {
    path: "https://indiannavy.nic.in/",
    label: "Indian Navy",
    external: true,
  },
  {
    path: "https://indianairforce.nic.in/",
    label: "Indian Air Force",
    external: true,
  },
  {
    path: "http://bsf.gov.in/",
    label: "Border Security Force (BSF)",
    external: true,
  },
  {
    path: "https://crpf.gov.in/",
    label: "Central Reserve Police Force (CRPF)",
    external: true,
  },
  {
    path: "https://www.cisf.gov.in/",
    label: "Central Industrial Security Force (CISF)",
    external: true,
  },
  {
    path: "https://ssb.gov.in/",
    label: "Sashastra Seema Bal (SSB)",
    external: true,
  },
  {
    path: "https://www.nsg.gov.in/",
    label: "National Security Guard (NSG)",
    external: true,
  },
  {
    path: "https://itbpolice.nic.in/",
    label: "Indo-Tibetan Border Police (ITBP)",
    external: true,
  },
  {
    path: "https://igotkarmayogi.gov.in/#/",
    label: "Karmyogi Bharat",
    external: true,
  },
  { path: "https://mygov.in/", label: "MyGov", external: true },
  {
    path: "https://www.nic.in/",
    label: "National Informatics Centre (NIC)",
    external: true,
  },
];
