import React from "react";
// import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
// import { useQueryDirectorGenerals } from "../useHook/query/useQueryDirectorGeneral";

const MainContain = ({t}) => {
  //   const {
  //   data: generals,
  //   isLoading: loading,
  //   isError: error,
  // } = useQueryDirectorGenerals();
  // console.log({dgggggggAR:generals})
  // const { t, i18n } = useTranslation();
  return (
    <div className="py-2">
      {/* Hero Section */}
      <div className="relative flex w-full min-h-[550px]">
        <div
          // className="bg-[url('/images/strssindiaBg02.png')] absolute top-0 left-0 w-full h-full bg-no-repeat bg-center z-0"
          className="bg-[url('/images/strssindiaBg02.webp')] absolute top-0 left-0 w-full h-full bg-no-repeat bg-center z-0"

          style={{
            // backgroundImage: "url('/images/strssindiaBg02.png')",
            backgroundSize: "100% 100%",
          }}
        >
          {/* <div
            className="relative w-full  h-full bg-contain bg-no-repeat bg-center bg-black/25"
            style={{ backgroundImage: "url('/images/Statu.png')" }}
          >
            <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-center pb-3">
              <h3 className="text-black text-center font-semibold">
                {t("SENTINELS OF THE NORTH EAST")}
              </h3>
            </div>
          </div> */}
          <div className="relative w-full h-full bg-black/25 overflow-hidden">
            {/* Shadow Layer - blurred duplicate of background image */}
            {/* <div
              className="bg-[url('/images/Statu.png')] absolute inset-0 bg-contain bg-no-repeat bg-center blur-md opacity-40 scale-x-[1.05] scale-y-[1.35] translate-y-8"
              // style={{ backgroundImage: "url('/images/Statu.png')" }}
              aria-hidden="true"
            ></div> */}
            <div
              className="bg-[url('/images/Statu.webp')] absolute inset-0 bg-contain bg-no-repeat bg-center blur-md opacity-30 scale-x-[1.05] scale-y-[1.35] translate-y-8"
              // style={{ backgroundImage: "url('/images/Statu.png')" }}
              aria-hidden="true"
            ></div>

            {/* Actual Background Image */}
            <div
              className="bg-[url('/images/Statu.webp')] absolute inset-0 bg-contain bg-no-repeat bg-center z-10"
              // className="bg-[url('/images/Statu.png')] absolute inset-0 bg-contain bg-no-repeat bg-center z-10"

              // style={{ backgroundImage: "url('/images/Statu.png')" }}
            ></div>

            {/* Bottom Spread Shadow */}
            <div className="absolute bottom-[-10px] left-1/2 w-[100%] h-[40%] -translate-x-1/2 bg-gradient-to-t from-black/30 to-transparent blur-lg rounded-b-full pointer-events-none z-20"></div>

            {/* Text Overlay */}
            <div className="absolute bottom-5 left-0 w-full h-full flex items-end justify-center pb-3 z-30">
              <h3 className="text-gray-300 text-4xl text-center font-semibold">
                {t("SENTINELS OF THE NORTH EAST")}
              </h3>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col lg:flex-row justify-around w-full px-10 z-10">
          {/* DG Section */}
          <div className="w-full lg:w-1/4 flex items-center justify-center mb-4 lg:mb-0">
            <div className="text-center">
              <div className="border-4 border-[#2D0707] p-1 bg-[#165D06] inline-block">
                <div className="border-4 border-[#B40A0A] inline-block">
                  <img
                    src="/images/LTGVikashLakhera.jpg"
                    alt="Director General"
                    className="max-h-[250px] object-contain"
                  />
                </div>
              </div>
              <div className="border-2 border-black text-gray-200 py-2 mt-2 w-full bg-gray-600/40">
                {/* <div className="border-2 border-[#B40A0A] text-black py-2 mt-2 w-full bg-gradient-to-b from-[#a9cfa099] to-[#bcddb599]"> */}
                <p className="mb-0 font-bold text-sm">
                  Director General of Assam Rifles
                </p>
                <p className="mb-0 font-bold text-sm">Lt Gen Vikash Lakhera</p>
                <p className="mb-0 font-bold text-sm">AVSM, SM</p>
                <div className="flex items-center justify-center mt-2">
                  <Link
                    to="/dg-section"
                    className="text-emerald-500 hover:text-emerald-400 font-semibold"
                  >
                    <span className="mr-1">DG's Message</span>
                    <span>&rsaquo;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* PM & HM Section */}
          <div className="w-full lg:w-3/5 flex flex-col gap-6 justify-center">
            {/* PM */}
            <div className="flex flex-col md:flex-row items-center justify-end gap-2">
              <div className="flex flex-col justify-end h-[100%]">
                <div className="text-center text-gray-200 border-2 border-black p-2 w-full max-w-[200px] bg-gray-600/40">
                  <p className="mb-1 font-bold text-sm">Sh. Narendra Modi</p>
                  <p className="mb-0 text-xs">
                    Honorable Prime Minister of India
                  </p>
                </div>
              </div>
              <div className="border-4 border-[#2D0707] p-1 bg-gradient-to-b from-[#d6ebd180] to-[#d2e7ce80] max-w-[200px] w-full">
                <div className="border-4 border-[#B40A0A] w-full">
                  <img
                    src="/images/NarenderaModi.png"
                    alt="Prime Minister"
                    className="w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* HM */}
            <div className="flex flex-col md:flex-row items-center justify-end gap-2">
              <div className="flex flex-col justify-end h-[100%]">
                <div className="text-center text-gray-200 border-2 border-black p-2 w-full max-w-[200px] bg-gray-600/40">
                  <p className="mb-1 font-bold text-sm">Sh. Amit Shah</p>
                  <p className="mb-0 text-xs">
                    Minister of Home Affairs of India
                  </p>
                </div>
              </div>
              <div className="border-4 border-[#2D0707] p-1 bg-gradient-to-b from-[#d6ebd180] to-[#d2e7ce80] max-w-[200px] w-full">
                <div className="border-4 border-[#B40A0A] w-full">
                  <img
                    src="/images/AmitShah.png"
                    alt="Home Minister"
                    className="w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Update Marquee */}
      <div className="flex flex-row bg-black/30">
        <div className="flex items-center min-h-[20%]">
          <div className="flex items-center bg-gradient-to-r from-[#6a11cb] to-[#2575fc] rounded-tr-[30px] rounded-br-[30px] shadow-md pl-5 py-2 text-white font-semibold text-sm md:min-w-[180px] max-w-[230px]">
            <span className="hidden md:block">{t("LATEST UPDATE")}</span>
            <span className="md:ml-2 w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[12px] border-l-white drop-shadow"></span>
          </div>
        </div>
        <marquee
          behavior="scroll"
          direction="left"
          scrollAmount="6"
          className="flex items-center text-yellow-400 text-sm px-4"
        >
          {t("recordBranchCoord")}: {t("assamRiflesHelpline")} (Toll Free)
          18003453649. {t("servicePensionEnquiry")}.
          {t("grievanceRedressalEmail")}{" "}
          <span className="text-yellow-400">
            ***{t("covidSafetyMessage")} {t("azadiKaAmritMahotsav")}
          </span>
        </marquee>
      </div>
    </div>
  );
};

export default MainContain;
