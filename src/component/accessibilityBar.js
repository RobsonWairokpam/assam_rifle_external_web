import React, { useCallback } from "react";
import DarkModeToggle from "./themeButtin";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../redux/slicer/languageSlice";
import { useTranslation } from "react-i18next";
import { decreaseSize, defaultSize, increaseSize } from "../redux/slicer/textSlicer";

const AccessibilityBar = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const savedLanguage = sessionStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const handleLanguageChange = useCallback(
    (e) => {
      const newLanguage = e.target.value;

      const confirmed = window.confirm(
        `Do you want to switch to ${
          newLanguage === "en" ? "English" : "Hindi"
        }?`
      );

      if (confirmed) {
        dispatch(setLanguage(newLanguage));
        i18n.changeLanguage(newLanguage);
      }
    },
    [dispatch, i18n]
  );



  return (
    <div className="w-full text-gray-100 text-sm">
      {/* Outer Container */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-800   space-y-2 md:space-y-0">
        {/* Left - Welcome */}
        {/* <div className=" whitespace-nowrap px-4">{t("WelcometoArWeb")}</div> */}
        <div className=" whitespace-nowrap px-4 w-full md:w-[80%] lg:w-[80%]">
          <marquee
            behavior="scroll"
            direction="left"
            scrollAmount="6"
            className="flex items-center font-semibold text-lg text-yellow-400  px-4"
          >
            {t("WelcometoArWeb")}
          </marquee>
        </div>

        {/* Right - Controls */}
        <div className="flex min:w-[20%] px-4 bg-gray-700 flex-wrap md:flex-nowrap items-center gap-2 text-xs md:text-sm   ">
          <p
            onClick={()=> dispatch(defaultSize())}
            aria-label="Normal font"
            className="hover:underline text-red-200 cursor-pointer"
          >
            A
          </p>
          <span className="hidden md:inline">|</span>

          <p
            onClick={()=> dispatch(decreaseSize())}
            aria-label="Decrease font "
            className="hover:underline text-red-20 cursor-pointer"
          >
            A–
          </p>
          <p
            onClick={()=>dispatch(increaseSize())}
            aria-label="Increase font"
            className="hover:underline text-red-200 cursor-pointer"
          >
            A+
          </p>

          <span className="hidden md:inline">|</span>

          <select
            className="bg-transparent text-gray-100 px-1 py-1 rounded focus:outline-none"
            value={savedLanguage ?? currentLanguage}
            onChange={handleLanguageChange}
            aria-label="Select language"
          >
            <option value="en" className="text-black">
              English
            </option>
            <option value="hi" className="text-black">
              हिंदी
            </option>
          </select>

          <span className="hidden md:inline">|</span>

          {/* <DarkModeToggle /> */}

          {/* <span className="hidden md:inline">|</span> */}
          {/* 
          <button
            onClick={() => alert("Screen reader support")}
            aria-label="Screen reader support"
            className="hover:underline"
          >
            🔊
          </button> */}

          {/* <span className="hidden md:inline">|</span> */}

          <a
            href="/site-map"
            className="hover:underline hover:text-gray-400 text-gray-100"
          >
            {t("siteMap")}
          </a>
          {/* <span className="hidden md:inline">|</span> */}
          {/* <a href="/feedback" className="hover:underline">
            प्रतिक्रिया
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default AccessibilityBar;
