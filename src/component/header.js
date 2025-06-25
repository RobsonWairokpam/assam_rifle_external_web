import React, { memo, useCallback, useEffect, useState } from "react";
import "../css/header.css";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../redux/slicer/languageSlice";
import { FaSearch } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const savedLanguage = localStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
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
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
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

  const handleLanguageChange = useCallback(
    (e) => {
      const newLanguage = e.target.value;
      dispatch(setLanguage(newLanguage));
      i18n.changeLanguage(newLanguage);
    },
    [dispatch, i18n]
  );

  const handleSearchClick = useCallback(
    () => setIsSearchExpanded((prev) => !prev),
    []
  );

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
    const baseClass =
      "block px-3 py-2 text-sm bg-gray-900  font-medium text-gray-200 hover:text-pink-500 ";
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
            className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-indigo-600"
          >
            {t(title)}
          </a>
        );
      }

      return (
        <div className="relative dropdown group hover-dropdown" key={id}>
          <button className="bg-transparent hover:border-none border-none inline-flex items-center px-3 py-2 text-white rounded-md hover:text-emerald-500">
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
      <nav
        className={`relative z-10 p-0 mb-0 transition-all duration-300 ease-in-out transform ${
          showNavbar
            ? "opacity-100 translate-y-0 h-auto"
            : "opacity-0 -translate-y-4 h-0 overflow-hidden"
        }`}
      >
        <div className="bg-[url('/images/rlogo032.png')]  bg-no-repeat bg-center bg-[length:85%_115%] w-full h-full flex flex-col md:flex-row justify-between items-center px-2 md:px-3 py-2">
          {/* Logos */}
          <div className="flex justify-between items-center w-full md:w-auto mb-2 md:mb-0">
            {/* <Logo
              src="/docs/compressedimages/184.png"
              alt="Right Logo"
              windowWidth={windowWidth}
            /> */}
            <Logo
              src="images/leftLogioHeader.png"
              alt="Left Logo"
              windowWidth={windowWidth}
            />
          </div>

          {/* Right side: Search + FAQ + Language */}
          <div className="flex flex-col sm:flex-row items-center w-full md:w-auto space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="search-container flex items-center space-x-2">
              <div
                className={`search-input-container ${
                  isSearchExpanded ? "expanded" : ""
                }`}
              >
                <input
                  type="search"
                  placeholder="Search"
                  className="search-input px-2 py-1 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Search"
                  aria-expanded={isSearchExpanded}
                />
              </div>
              <button
                onClick={handleSearchClick}
                className="p-2 bg-transparent border-none"
              >
                <FaSearch className="text-white hover:text-emerald-500 " />
              </button>
            </div>

            {/* FAQ Link */}
            <div className="flex space-x-4 justify-start items-center">
              <div className="mx-2 sm:mx-0">
                <a
                  href="/faqs"
                  className="text-white text-[16px] font-medium hover:underline hover:text-emerald-500"
                >
                  {t("FAQS")}
                </a>
              </div>

              {/* Language Selector */}
              <div className="ml-0 sm:ml-2 shrink-0">
                <select
                  className="form-select bg-gray-300 text-black px-2 py-1 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={savedLanguage ?? currentLanguage}
                  onChange={handleLanguageChange}
                  aria-label="Select language"
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <nav
        className={` shadow-md sticky top-0 z-50  w-[100%] ${
          showNavbar ? "" : "bg-black/50"
        }`}
      >
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center w-[100%]">
            {/* Desktop Nav - Left */}
            <div className="hidden sm:flex space-x-2  w-[43%] flex justify-end">
              {renderNavItems(navItemLeft)}
            </div>
            <div className="flex-shrink-0 flex justify-center items-center  w-[15%]">
              <img
                src="/docs/compressedimages/184.png"
                alt="Logo"
                className={` cursor-pointer  transition-all object-fill duration-300 ${
                  showNavbar ? "" : "md:h-[80px]"
                }`}
                // style={{objectPosition:"center", objectFit:"cover"}}
                onClick={() => navigate("/")}
              />
            </div>
            {/* Desktop Nav - Right */}
            <div className="hidden sm:flex space-x-2 w-[43%] flex justify-start">
              {renderNavItems(navItemRight)}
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
      { path: "/organisational-structure", label: "Organisational Structure" },
      { path: "/director-generals", label: "Director Generals" },
      { path: "/history", label: "History of Assam Rifles" },
      // { path: "/commanders", label: "Former DG" },
      { path: "/honours-and-awards", label: "Pride and Honors" },
      { path: "/role-ar", label: "Role of Assam Rifles" },
      // { path: "/coming-soon", label: "Our Heroes" },
      { path: "/act-rule", label: "Act and Rule" },
      { path: "/officer-key-post", label: "Officers Holding Key Posts" },
      { path: "/special-units", label: "Special Units" },
      { path: "/martyr-gallery", label: "Martyr's Gallery" },
      { path: "/operation-achievement", label: "Operational Achievement" },
    ],
  },
  {
    title: "Structure & Administration",
    id: "structure-administration",
    items: [
      // { path: "/organisational-structure", label: "Organisation Chart" },
      { path: "/hq-dgar", label: "HQ DGAR" },
      { path: "/ig-south", label: "IGAR SOUTH" },
      { path: "/ig-north", label: "IGAR NORTH" },
      { path: "/ig-east", label: "IGAR EAST" },
      // { path: "/ar-policies-and-acts", label: "Policies" },
    ],
  },
  {
    title: "Training & Information",
    id: "training-information",
    items: [
      { path: "/artc", label: "ARTC" },
      { path: "/faqs", label: "FAQ" },
      { path: "/rti-information", label: "RTI" },
      // { path: "/coming-soon", label: "Cyber Security policies" },
    ],
  },

  // //   {
  // //     title: "Organizations",
  // //     id: "organizations",
  // //     items: [{ path: "/organisational-structure", label: "Organisation Chart" }],
  // //   },
  // //   {
  // //     title: "Dte/Zone",
  // //     id: "dte-zone",
  // //     items: [
  // //       { path: "/coming-soon", label: "HQ DGAR" },
  // //       { path: "/coming-soon", label: "IGAR SOUTH" },
  // //       { path: "/coming-soon", label: "IGAR NORTH" },
  // //       { path: "/coming-soon", label: "IGAR EAST" },
  // //     ],
  // //   },
  // {
  //   title: "P&A",
  //   id: "policies",
  //   items: [{ path: "/ar-policies-and-acts", label: "Policies" }],
  // },
  // //   {
  // //     title: "Training",
  // //     id: "training",
  // //     items: [
  // //       { path: "#", label: "ARTC" },
  // //       { path: "/faqs", label: "FAQ" },
  // //     ],
  // //   },
  // {
  //   title: "RTI",
  //   id: "rti",
  //   items: [{ path: "/rti-information", label: "RTI" }],
  // },
];
const navItemRight = [
  {
    title: "Honor & Awards",
    id: "awards",
    items: [{ path: "/honours-and-awards", label: "Awards" }],
  },
  {
    title: "Policy",
    id: "policy",
    items: [
      { path: "/cyber-security", label: "Cyber Security policies" },
      { path: "/ar-policies-and-acts", label: "Policies" },
    ],
  },
  {
    title: "Services",
    id: "csoc",
    items: [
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
    ],
  },
  {
    title: "Quick links",
    id: "quick-links",
    items: [
      // {
      //   title: "Defense Services",
      //   items: [
      //     {
      //       path: "https://indianarmy.nic.in/",
      //       label: "Indian Army",
      //       external: true,
      //     },
      //     {
      //       path: "https://indiannavy.nic.in/",
      //       label: "Indian Navy",
      //       external: true,
      //     },
      //     {
      //       path: "https://indianairforce.nic.in/",
      //       label: "Indian Air Force",
      //       external: true,
      //     },
      //   ],
      // },
      // {
      //   title: "Paramilitary Services",
      //   items: [
      //     {
      //       path: "http://bsf.gov.in/",
      //       label: "Border Security Force (BSF)",
      //       external: true,
      //     },
      //     {
      //       path: "https://crpf.gov.in/",
      //       label: "Central Reserve Police Force (CRPF)",
      //       external: true,
      //     },
      //     {
      //       path: "https://www.cisf.gov.in/",
      //       label: "Central Industrial Security Force (CISF)",
      //       external: true,
      //     },
      //     {
      //       path: "https://ssb.gov.in/",
      //       label: "Sashastra Seema Bal (SSB)",
      //       external: true,
      //     },
      //     {
      //       path: "https://www.nsg.gov.in/",
      //       label: "National Security Guard (NSG)",
      //       external: true,
      //     },
      //     {
      //       path: "https://itbpolice.nic.in/",
      //       label: "Indo-Tibetan Border Police (ITBP)",
      //       external: true,
      //     },
      //   ],
      // },
      { path: "/aresa", label: "ARESA" },
      { path: "/arwwa", label: "ARWWA" },
      { path: "/argis", label: "ARGIS" },
      { path: "/warb", label: "WARB" },
      {
        path: "https://play.google.com/store/apps/details?id=com.arsparsh.ars&hl=en_IN",
        label: "AR - SPARSH",
        external: true,
      },
      {
        path: "http://170.170.170.20:8055/docs/ayushman%20caf/CGHS-EMPANELED-HCOs-FOR-CONVERGENCE-SCHEME.pdf",
        label: "List of Emplaned Hospitals",
        external: true,
      },
      {
        path: "http://170.170.170.20:8055/docs/ayushman%20caf/User-Manual-for-Reimbursement-Module.pdf",
        label: "Reimbursement User Manual",
        external: true,
      },
      { path: "/faqs-ayushman", label: "FAQ" },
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
      // {
      //   title: "Others",
      //   items: [
      //     { path: "https://mygov.in/", label: "MyGov", external: true },
      //     {
      //       path: "https://www.nic.in/",
      //       label: "National Informatics Centre (NIC)",
      //       external: true,
      //     },
      //   ],
      // },
    ],
  },

  //   {
  //     title: "Contact Us",
  //     id: "contact",
  //     items: [{ path: "/contact", label: "Contact us" }],
  //   },
  //   {
  //     title: "Go To",
  //     id: "go-to",
  //     items: [{ path: "/coming-soon", label: "Go To" }],
  //   },
];
