import React, { memo, useEffect, useState } from "react";
import "../css/header.css";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
// import { setLanguage } from "../redux/slicer/languageSlice";
import { FaHome, FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import AccessibilityBar from "./accessibilityBar";
import { getTextSizeForbase } from "../utils/textSize";

const Header = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  // const dispatch = useDispatch();
  const savedLanguage = localStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  // Track which Quick Links submenu is open
  const [openDropdowns, setOpenDropdowns] = useState({});

  useEffect(() => {
    i18n.changeLanguage(savedLanguage ? savedLanguage : currentLanguage);
  }, []);

  useEffect(() => {
    console.log("Scroll position is at the top", window.scrollY);
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setTimeout(() => setShowNavbar(true), 100);
      } else {
        setTimeout(() => setShowNavbar(false), 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth >= 992 && expanded) {
        setExpanded(false);
      }
      if (window.innerWidth < 992 && isSearchExpanded) {
        setIsSearchExpanded(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [expanded, isSearchExpanded]);

  // const handleLanguageChange = useCallback(
  //   (e) => {
  //     const newLanguage = e.target.value;
  //     dispatch(setLanguage(newLanguage));
  //     i18n.changeLanguage(newLanguage);
  //   },
  //   [dispatch, i18n]
  // );

  // const handleSearchClick = useCallback(
  //   () => setIsSearchExpanded((prev) => !prev),
  //   []
  // );

  const Logo = memo(({ src, alt, className, windowWidth }) => {
    const getHeight = () => {
      if (alt === "Left Logo" || alt === "Right Logo") {
        if (windowWidth < 576) return "3em";
        if (windowWidth < 768) return "4em";
        return "6em";
      }
      return undefined;
    };

    return (
      <img
        src={src}
        alt={alt}
        style={{ height: getHeight() }}
        className={className}
        loading="lazy"
      />
    );
  });
  const toggleDropdown = (id) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderLink = (item) => {
    const baseClass = ` ${textBase} block px-3 py-2 text-sm bg-gray-900  font-medium text-gray-200 hover:text-pink-500 text-start`;
    const label = t(item.label || item.title);
    return item.external ? (
      <a
        href={item.path}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {label}
      </a>
    ) : (
      <a href={item.path} className={baseClass}>
        {label}
      </a>
    );
  };

  const renderDropdownItems = (items) =>
    items.map((item, i) => {
      return <div key={i}>{renderLink(item)}</div>;
    });

  const renderNavItems = (navItems) =>
    navItems.map(({ id, title, items }) => {
      // const isDropdownOpen = openDropdownId === id;
      // const isQuickLinks = id === "quick-links"; // safer than matching title

      if (!items || items.length === 0) {
        return (
          <a
            key={id}
            href="/"
            className={`px-3 py-2 rounded-md text-sm font-medium text-white hover:text-indigo-600 ${textBase}`}
          >
            {t(title)}
          </a>
        );
      }

      return (
        <div className="relative dropdown group hover-dropdown" key={id}>
          <button
            className={`bg-transparent hover:border-none border-none inline-flex items-center px-3 py-2 ${textBase} text-white rounded-md hover:text-emerald-500`}
          >
            {t(title)}
            <svg
              className="ml-1 h-4 w-4 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M5.25 7.5L10 12.25L14.75 7.5H5.25Z" />
            </svg>
          </button>

          <div className="dropdown-menu absolute left-0 mt-0 bg-white  rounded-md shadow-lg w-56 z-50">
            {renderDropdownItems(items)}
          </div>
        </div>
      );
    });

  return (
    <header className="header">
      {/* {showNavbar && <AccessibilityBar />} */}
      <AccessibilityBar />
      <nav
        className={`relative z-10 p-0 mb-0 transition-all duration-300 ease-in-out transform ${
          showNavbar
            ? "opacity-100 translate-y-0 h-auto"
            : "opacity-0 -translate-y-4 h-0 overflow-hidden"
        }`}
      >
        {/* <div className=" hidden md:hidden  absolute lg:grid grid-cols-12  w-[100%]  z-0">
          <div className=" bg-[url('/images/icons/subMidNav.png')] bg-repeat-space  bg-[length:100%_100%] h-[8em]  col-span-12 md:col-span-6"></div>
          <div className="bg-[url('/images/icons/subMidNav.png')] bg-repeat-space  bg-[length:100%_100%]  h-[8em]   col-span-12 md:col-span-6"></div>
        </div> */}

        <div className="bg-[url('/images/icons/nbar_01.webp')] opacity-100 relative  bg-repeat-space bg-center bg-[length:118%_100%] lg:bg-[length:100%_100%] md:bg-[length:118%_100%]  w-full h-full flex flex-col md:flex-row justify-center lg:justify-between items-center px-2 md:pl-8  md:pr-4">
          {/* <div className="bg-[url('/images/rlogo032.png')] relative  bg-no-repeat bg-center bg-[length:85%_115%] w-full h-full flex flex-col md:flex-row justify-center lg:justify-between items-center px-2 md:px-8 "> */}
          {/* Logos */}
          <div className="text-white hidden md:hidden lg:block ">
            {" "}
            <Logo
              src="images/icons/arlogo.webp"
              alt="Left Logo"
              windowWidth={windowWidth}
            />
          </div>{" "}
          <div className="text-white  lg:block">
            {" "}
            <img
              src="/images/icons/logo_01.webp"
              alt="Left Logo"
              className="h-[60px] md:h-[100px] lg:h-[125px]"
              // windowWidth={windowWidth}
            />
          </div>
          {/* <div className="flex  flex-col justify-between mb-20   lg:absolute  items-center h-[30px] w-full md:w-auto  ">
            <img
              src="images/icons/arlogo.png"
              alt="Left Logo"
              className="h-[70px] md:h-[110px] lg:h-[125px]"
              // windowWidth={windowWidth}
            />
            <p className="text-[#35d5b3] text-lg uppercase font-bold hidden md:hidden lg:block">{t("assam")}&nbsp;<span className="text-[#d648ec]">{t("rifles")}</span></p>
          </div> */}
          <div className="hidden  md:hidden lg:flex md:justify-end  lg:justify-end items-center w-full md:w-auto mb-2 md:mb-0">
            {/* <Logo
              src="images/icons/sigsSmall.gif"
              alt="Left Logo"
              windowWidth={windowWidth}
            /> */}
            <img
              src="images/icons/sigsSmall.gif"
              alt="Left Logo"
              className="h-[3em] md:h-[4em] lg:h-[5em]"
              // windowWidth={windowWidth}
            />
          </div>
        </div>
      </nav>

      <nav
        className={` shadow-md sticky top-0 z-50  w-[100%] ${
          showNavbar ? " bg-blue-800" : "bg-blue-800/70"
        }`}
      >
        <div className=" mx-auto px-4 sm:px-2 lg:px-4 lg:relative">
          {/* <div className=" mx-auto  lg:relative"> */}
          <div className="absolute h-full hidden md:hidden lg:flex justify-center items-center ">
            {" "}
            <p className="text-yellow-400 text-lg z-50 uppercase font-bold hidden md:hidden lg:block">
              {/* <p className="text-[#35d5b3] text-lg z-50 uppercase font-bold hidden md:hidden lg:block"> */}
              {t("assam")}&nbsp;
              {/* <span className="text-[#d648ec]">{t("rifles")}</span> */}
              <span className="text-yellow-400">{t("rifles")}</span>
            </p>
          </div>
          <div className="flex justify-between  md:justify-center flex-row h-11 items-center ">
            <button
              onClick={() => navigate("/")}
              className="text-white hover:text-emerald-400 transition p-2 bg-transparent"
            >
              <FaHome className="w-6 h-6" />
            </button>
            {/* Desktop Nav - Left */}
            <div className="hidden sm:flex space-x-2   justify-end">
              {renderNavItems(navItemLeft)}
            </div>
            {/* <div className="  flex-shrink-0 flex justify-center items-center  max-w-[15%]">
              <img
                src="/docs/compressedimages/184.png"
                alt="Logo"
                //
                className={` cursor-pointer  transition-all object-fill duration-300 ${
                  showNavbar ? "" : "md:h-[80px]"
                }`}
                onClick={() => navigate("/")}
              />
            </div> */}
            {/* Desktop Nav - Right */}
            <div className="hidden sm:flex space-x-2   justify-start">
              {renderNavItems(navItemRight)}
            </div>
            {/* Search */}
            <div className="search-container flex items-center space-x-2 ml-0 md:ml-2">
              <div className="flex items-center justify-center">
                <input
                  type="search"
                  placeholder="Search"
                  className="search-input px-2 py-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Search"
                  aria-expanded={true}
                />
              </div>{" "}
              <button
                // onClick={handleSearchClick}
                className="p-2 bg-transparent border-none"
              >
                <FaSearch className="text-white hover:text-emerald-500 " />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center sm:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-emerald-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen ? (
                  <svg
                    className="block h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="sm:hidden" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[...navItemLeft, ...navItemRight].map((section) => {
                const sectionHasItems = section.items?.length;
                const isSectionOpen = openDropdowns[section.id];

                return (
                  <div key={section.id}>
                    {sectionHasItems ? (
                      <>
                        <button
                          onClick={() => toggleDropdown(section.id)}
                          className="w-full bg-gray-500 flex justify-between items-center px-3 py-2 text-left text-gray-300 font-semibold hover:text-white"
                        >
                          {t(section.title)}
                          <span>{isSectionOpen ? "▲" : "▼"}</span>
                        </button>
                        {isSectionOpen && (
                          <div className="ml-4">
                            {section.items.map((item, i) => {
                              const hasSubItems = item.items?.length;
                              const subKey = `${section.id}-${i}`;
                              const isSubOpen = openDropdowns[subKey];

                              return (
                                <div key={subKey} className="">
                                  {hasSubItems ? (
                                    <>
                                      <button
                                        onClick={() => toggleDropdown(subKey)}
                                        className="w-full  flex justify-between items-center px-3 py-1 text-left text-gray-300 hover:text-gray-300"
                                      >
                                        {t(item.title)}
                                        <span>{isSubOpen ? "−" : "+"}</span>
                                      </button>
                                      {isSubOpen && (
                                        <div className="ml-4">
                                          {item.items.map((sub, j) => (
                                            <div key={j} className="ml-2">
                                              {renderLink(sub)}
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </>
                                  ) : (
                                    <div className="ml-2">
                                      {renderLink(item)}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <a
                        href="/"
                        className="block px-3 py-2 text-gray-700 hover:text-indigo-600 text-base font-medium"
                      >
                        {t(section.title)}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
const navItemLeft = [
  //   {
  //     title: "Home",
  //     id: "home",
  //     items: [],
  //   },
  {
    title: "About Us",
    id: "about",
    items: [
      { path: "/director-generals", label: "Director Generals" },
      { path: "/commanders", label: "Leaders" },
      { path: "/role-ar", label: "Role of Assam Rifles" },
      { path: "/martyr-gallery", label: "Martyr's Gallery" },
    ],
  },
  {
    title: "organization",
    id: "organization",
    items: [
      { path: "/organisational-structure", label: "Organisational Structure" },
    ],
  },
  {
    title: "Training",
    id: "training-information",
    items: [
      { path: "/artc", label: "atrc" },
      { path: "/faqs", label: "FAQ" },
    ],
  },
];
const navItemRight = [
  {
    title: "publication",
    id: "policy",
    items: [
      { path: "/cyber-security", label: "Cyber Security policies" },
      { path: "/ar-policies-and-acts", label: "Policies" },
    ],
  },

  {
    title: "rti",
    id: "quick-links",
    items: [{ path: "/rti-information", label: "RTI" }],
  },
];
