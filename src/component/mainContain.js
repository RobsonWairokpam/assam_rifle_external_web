import React, { useCallback, useEffect, useRef, useState } from "react";
// import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useQueryFeaturePhoto } from "../useHook/query/useQueryFeaturePhoto";
// import { useQueryDirectorGenerals } from "../useHook/query/useQueryDirectorGeneral";

const MainContain = ({ images, t }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);
  const { data, isLoading, isError, error } = useQueryFeaturePhoto();

  console.log("Data from query:", data);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? (data?.length || 1) - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === (data?.length || 1) - 1 ? 0 : prev + 1
    );
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide(); // Cleanup on unmount
    // eslint-disable-next-line
  }, [data?.length]); // Restart interval if data changes

  const startAutoSlide = () => {
    stopAutoSlide(); // Avoid duplicate intervals
    if (!data?.length) return;
    intervalRef.current = setInterval(() => {
      setSelectedIndex((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    }, 3000); // Change every 3s
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);
  // const nextSlide = () => {
  //   setCurrentIndex((prev) => (prev + 1) % images.length);
  // };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (!isHovered) {
      intervalRef.current = setInterval(() => {
        nextSlide();
      }, 3000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isHovered, currentIndex, nextSlide]);

  return (
    <div className="py-0">
      {/* Hero Section */}
      <div className="relative flex w-full min-h-[480px]">
        <div
          className="bg-[url('/images/strssindiaBg03.webp')] absolute top-0 left-0 w-full h-full bg-no-repeat bg-center z-0"
          style={{ backgroundSize: "100% 100%" }}
        >
          <div className="relative w-full h-full bg-black/25 overflow-hidden">
            <div className="absolute bottom-[-10px] left-1/2 w-[100%] h-[40%] -translate-x-1/2 bg-gradient-to-t from-black/30 to-transparent blur-lg rounded-b-full pointer-events-none z-20"></div>
            {/* <div className="absolute bottom-5 left-0 w-full h-full flex items-end justify-center pb-3 z-50">
              <h3 className="text-gray-300 text-4xl text-center font-semibold">
                {t("SENTINELS OF THE NORTH EAST")}
              </h3>
            </div> */}
          </div>
        </div>

        <div className="relative flex flex-col lg:flex-row justify-between w-full px-4 md:px-4 lg:px-4 z-10 gap-3">
          {/* DG Section */}
          <div className="w-full lg:w-[22%] p-3 flex items-center justify-center mb-4 lg:mb-0">
            <div className="text-center  p-2 bg-gray-300/40">
              {/* <div className="border-4 border-[#2D0707] p-1 bg-[#165D06] inline-block"> */}
              <div className="border border-black p-2 inline-block">
                <img
                  src="/images/icons/DG_photo_new.webp"
                  alt="Director General"
                  className="max-h-[380px] object-contain"
                />
              </div>
              {/* </div> */}
              <div className=" text-black py-2  w-full ">
                <p className="mb-0 font-bold text-lg">Lt Gen Vikas Lakhera</p>
                <p className="mb-0 font-bold text-lg">AVSM, SM</p>{" "}
                <p className="mb-0 font-bold text-lg">
                  Director General of Assam Rifles
                </p>
                <div className="flex items-center justify-center mt-2">
                  <Link
                    to="/dg-section"
                    className="text-supportTeal hover:underline hover:text-supportTeal font-semibold"
                  >
                    <span className="mr-1">DG's Message</span>
                    <span>&rsaquo;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel */}
          {!isLoading && !isError && data?.length > 0 ? (
            <div
              className="relative w-full  lg:w-[55%] overflow-hidden select-none flex justify-center items-center "
              onMouseEnter={stopAutoSlide}
              onMouseLeave={startAutoSlide}
            >
              <div className="relative w-full h-[590px] md:h-[600px]">
                {data?.map((src, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      index === currentIndex
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0"
                    }`}
                  >
                    <img
                      src={data[selectedIndex]?.THUMBNAIL_PATH}
                      alt={data[selectedIndex]?.alt}
                      className="absolute top-1/2 left-1/2 w-full h-full object-center  object-contain lg:object-fill transform -translate-x-1/2 -translate-y-1/2 opacity-90"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {/* Prev Button */}
              <button
                onClick={handleNext}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 flex items-center justify-center text-white z-20"
                aria-label="Previous Slide"
              >
                <IoIosArrowBack className="text-white absolute" />
              </button>

              {/* Next Button */}
              <button
                onClick={handlePrev}
                className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 flex items-center justify-center  text-white z-20"
                aria-label="Next Slide"
              >
                <IoIosArrowForward className="text-white absolute" />
              </button>
            </div>
          ) : (
            <div
              className="relative w-full  lg:w-[55%] overflow-hidden select-none flex justify-center items-center "
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="relative w-full h-[590px] md:h-[600px]">
                {images.map((src, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ${
                      index === currentIndex
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0"
                    }`}
                  >
                    <img
                      src={src}
                      alt={t("carouselImage", { number: index + 1 })}
                      className="absolute top-1/2 left-1/2 w-full h-full object-center  object-contain lg:object-fill transform -translate-x-1/2 -translate-y-1/2 opacity-90"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {/* Prev Button */}
              <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 flex items-center justify-center text-white z-20"
                aria-label="Previous Slide"
              >
                <IoIosArrowBack className="text-white absolute" />
              </button>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 flex items-center justify-center  text-white z-20"
                aria-label="Next Slide"
              >
                <IoIosArrowForward className="text-white absolute" />
              </button>
            </div>
          )}

          {/* PM & HM Section */}
          <div className="w-full lg:w-[23%] h-full  lg:pt-0 flex flex-col justify-center gap-0 items-center">
            {[
              {
                name: "Sh. Narendra Modi",
                title: "Honorable Prime Minister of India",
                img: "/images/NarenderaModi.png",
                alt: "Prime Minister",
              },
              {
                name: "Sh. Amit Shah",
                title: "Minister of Home Affairs of India",
                img: "/images/AmitShah.png",
                alt: "Home Minister",
              },
            ].map((leader, index) => (
              <div
                key={index}
                className="flex relative justify-end items-center h-[40%] md:h-[30%] lg:h-[50%] bg-transparent w-full overflow-hidden"
              >
                <div className="flex-1 w-full px-1 mt-14 md:mb-1 lg:mt-16   py-3 text-left border-2 border-black">
                  <p className="text-lg font-bold text-secondaryYellow ">
                    {leader.name}
                  </p>
                  <p className="text-xs md:text-lg lg:text-lg font-semibold text-white">
                    {leader.title}
                  </p>
                </div>
                <div className="w-40 sm:w-40 mb-14 md:mb-8 lg:mb-20 z-50 absolute right-0 bottom-0">
                  <img
                    src={leader.img}
                    alt={leader.alt}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ))}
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
