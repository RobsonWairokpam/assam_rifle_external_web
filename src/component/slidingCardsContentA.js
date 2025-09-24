import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getTextSizeForbase } from "../utils/textSize";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const CARD_WIDTH = 260;
const GAP = 16;
const SCROLL_AMOUNT = CARD_WIDTH + GAP;

function SlidingCards() {
  const { t } = useTranslation();
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      const container = scrollRef.current;
      if (!container) return;

      const { scrollLeft, offsetWidth, scrollWidth } = container;
      container.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });

      if (scrollLeft + offsetWidth + SCROLL_AMOUNT >= scrollWidth) {
        setTimeout(() => {
          container.scrollTo({ left: 0, behavior: "smooth" });
        }, 1500);
      }
    }, 3000);
  }, []);

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const scrollNext = () => {
    scrollRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
  };

  const scrollPrev = () => {
    scrollRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll, stopAutoScroll]);

  return (
    <div className=" relative group overflow-hidden  pr-4 pl-2">
      {/* Scroll Buttons */}
      <button
        onClick={scrollPrev}
        className=" absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 hidden  group-hover:flex  items-center justify-center text-white z-20"
        // className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-transparent hover:bg-white shadow-md  p-2"
        aria-label="Scroll Left"
      >
        <IoIosArrowBack className="text-white absolute " />
      </button>
      <button
        onClick={scrollNext}
        // className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-transparent hover:bg-white shadow-md p-2"
        className=" absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 hidden  group-hover:flex  items-center justify-center  text-white z-20"
        aria-label="Scroll Right"
      >
        <IoIosArrowForward className="text-white absolute " />
      </button>

      {/* Cards */}
      <div
        ref={scrollRef}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2"
      >
        {originalItems.map((item, index) => (
          <div
            key={index}
            className="w-[260px] flex-shrink-0 bg-bgOffWhite shadow-md  flex items-center px-3 py-2 gap-4 rounded hover:bg-sky-200  group  cursor-pointer"
            onClick={() => window.open(item?.path, "_blank")}
          >
            <img src={item.icon} alt={item.title} className="w-14 h-14" />
            {item.external ? (
              <a
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textBase} font-medium text-sky-900  hover:text-sky-800 `}
              >
                {t(item.title)}
              </a>
            ) : (
              <a
                // href={item.path}
                className={`${textBase} font-medium text-sky-900  hover:text-sky-800 `}
              >
                {t(item.title)}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SlidingCards;

const originalItems = [
  // { title: "aresa", icon: "/images/icons/ARESA.png", path: "/aresa" },
  { title: "arwwa", icon: "/images/icons/ARWWA.png", path: "/coming-soon" },
  {
    title: "sampark",
    icon: "/images/icons/samparkSetu.png",
    path: "https://samparksetu.assamrifles.gov.in/",
    external: true,
  },
  { title: "warb", icon: "/images/icons/WARB.jpeg", path: "/warb" },
  {
    title: "abpmjay(ayushman)",
    icon: "/images/icons/logo_01.webp",
    path: "https://ar-abpmjay.sourceinfosys.com:444/",
    external: true,
  },
  {
    title: "AR_SPARSH",
    icon: "/images/icons/logo_01.webp",
    path: "https://play.google.com/store/apps/details?id=com.arsparsh.ars&hl=en_IN",
    external: true,
  },
  {
    title: "List of Emplaned Hospitals",
    icon: "/images/icons/hospital.png",
    path: "/docs/ayushman caf/CGHS-EMPANELED-HCOs-FOR-CONVERGENCE-SCHEME.pdf",
    external: true,
  },
  { title: "FAQS", icon: "/images/icons/faq.png", path: "/faqs-ayushman" },
  // {
  //   title: "Honor & Awards",
  //   icon: "/images/icons/award-icon-2.jpg",
  //   path: "/honours-and-awards",
  // },
  {
    title: "procurement",
    icon: "/images/icons/Procurement.png",
    path: "https://eprocure.gov.in/cppp/tendersearch/cpppdata",
    external: true,
  },
];

// import { useCallback, useEffect, useRef } from "react";
// import { useTranslation } from "react-i18next";
// import { useSelector } from "react-redux";
// import { getTextSizeForbase } from "../utils/textSize";
// import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
// import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// import { useQueryApplicationList } from "../useHook/query/useQueryApplicationList";

// const CARD_WIDTH = 260;
// const GAP = 16;
// const SCROLL_AMOUNT = CARD_WIDTH + GAP;

// function SlidingCards() {
//   const { t } = useTranslation();
//   const scrollRef = useRef(null);
//   const intervalRef = useRef(null);
//   const textSize = useSelector((state) => state.text.size);
//   const textBase = getTextSizeForbase(textSize);
//   const { data, isError, isLoading, error } = useQueryApplicationList();

//   console.log("Data from query APPPLICATONNN:", data);

//   const startAutoScroll = useCallback(() => {
//     if (intervalRef.current) return;
//     intervalRef.current = setInterval(() => {
//       const container = scrollRef.current;
//       if (!container) return;

//       const { scrollLeft, offsetWidth, scrollWidth } = container;
//       container.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });

//       if (scrollLeft + offsetWidth + SCROLL_AMOUNT >= scrollWidth) {
//         setTimeout(() => {
//           container.scrollTo({ left: 0, behavior: "smooth" });
//         }, 1500);
//       }
//     }, 3000);
//   }, []);

//   const stopAutoScroll = useCallback(() => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }
//   }, []);

//   const scrollNext = () => {
//     scrollRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
//   };

//   const scrollPrev = () => {
//     scrollRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
//   };

//   useEffect(() => {
//     startAutoScroll();
//     return () => stopAutoScroll();
//   }, [startAutoScroll, stopAutoScroll]);

//   return (
//     <div className=" relative group overflow-hidden  pr-4 pl-2">
//       {/* Scroll Buttons */}
//       <button
//         onClick={scrollPrev}
//         className=" absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 hidden  group-hover:flex  items-center justify-center text-white z-20"
//         // className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-transparent hover:bg-white shadow-md  p-2"
//         aria-label="Scroll Left"
//       >
//         <IoIosArrowBack className="text-white absolute " />
//       </button>
//       <button
//         onClick={scrollNext}
//         // className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-transparent hover:bg-white shadow-md p-2"
//         className=" absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 hidden  group-hover:flex  items-center justify-center  text-white z-20"
//         aria-label="Scroll Right"
//       >
//         <IoIosArrowForward className="text-white absolute " />
//       </button>

//       {/* Cards */}
//       {isLoading ? (
//         <div className="w-full h-24 flex items-center bg-bgOffWhite/40 justify-center">
//           <div className="flex flex-col items-center">
//             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-bgOffWhite mb-4"></div>
//             <p className="text-bgOffWhite text-lg">{t("loading")}</p>
//           </div>
//         </div>
//       ) : isError ? (
//         <div className="w-full bg-bgOffWhite  h-10 flex items-center justify-center text-red-500 text-lg">
//           {error?.message || t("Something went wrong")}
//         </div>
//       ) : data ? (
//         <div
//           ref={scrollRef}
//           onMouseEnter={stopAutoScroll}
//           onMouseLeave={startAutoScroll}
//           className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2"
//         >
//           {data?.rData?.data?.map((item, index) => (
//             <div
//               key={index}
//               className="w-[260px] flex-shrink-0 bg-bgOffWhite shadow-md  flex items-center px-3 py-2 gap-4 rounded hover:bg-sky-200  group  cursor-pointer"
//               onClick={() => {
//                 const url = item?.APP_URL?.startsWith("http")
//                   ? item.APP_URL
//                   : `https://${item.APP_URL}`;
//                 window.open(url, "_blank");
//               }}
//             >
//               <img
//                 src={
//                   item?.LOGO.startsWith("data")
//                     ? item?.LOGO
//                     : item?.LOGO.startsWith("application")
//                     ? `data:${item?.LOGO}`
//                     : item?.LOGO.startsWith("/")
//                     ? `${item?.LOGO}`
//                     : item?.LOGO.startsWith("http")
//                     ? `${item?.LOGO}`
//                     : `data:application/video;base64,${item?.LOGO}`
//                 }
//                 alt={item?.APP_NAME}
//                 className="w-14 h-14"
//               />
//               {/* {item.external ? ( */}
//               <a
//                 // href={item?.APP_URL}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={`${textBase} font-medium text-sky-900  hover:text-sky-800 `}
//               >
//                 {t(item?.APP_NAME)}
//               </a>
//               {/* ) : (
//               <a
//                 // href={item.path}
//                 className={`${textBase} font-medium text-sky-900  hover:text-sky-800 `}
//               >
//                 {t(item?.APP_NAME)}
//               </a>
//             )} */}
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="w-full h-96 flex items-center justify-center text-gray-600 text-lg">
//           {t("No valid image found.")}
//         </div>
//       )}
//     </div>
//   );
// }

// export default SlidingCards;
