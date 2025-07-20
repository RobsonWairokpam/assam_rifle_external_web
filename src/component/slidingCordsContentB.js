import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getTextSizeForbase } from "../utils/textSize";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const CARD_WIDTH = 260;
const GAP = 16;
const SCROLL_AMOUNT = CARD_WIDTH + GAP;
const CARDS_VISIBLE = 6;

function SlidingCardsB() {
  const { t } = useTranslation();
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);
  const textSize = useSelector((state) => state.text.size);
  const textBase = getTextSizeForbase(textSize);
  const cardWidth = 260 + 16; // card width + gap

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) return; // prevent duplicate intervals

    intervalRef.current = setInterval(() => {
      const container = scrollRef.current;
      if (!container) return;

      const { scrollLeft, offsetWidth, scrollWidth } = container;

      container.scrollBy({ left: cardWidth, behavior: "smooth" });

      // Reset to start when nearing the end
      if (scrollLeft + offsetWidth + cardWidth >= scrollWidth) {
        setTimeout(() => {
          container.scrollTo({ left: 0, behavior: "smooth" });
        }, 1500);
      }
    }, 3000);
  }, []);
  const scrollNext = () => {
    scrollRef.current?.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
  };

  const scrollPrev = () => {
    scrollRef.current?.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
  };

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll(); // cleanup on unmount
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
      <div
        ref={scrollRef}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2"
      >
        {originalItems.map((item, index) => (
          <div
            key={index}
            className="w-[260px] flex-shrink-0 bg-bgOffWhite shadow-md  flex items-center px-3 py-2 gap-4 rounded hover:bg-blue-900  group  cursor-pointer"
            onClick={() => window.open(item?.path, "_blank")}
          >
            <img src={item.icon} alt={item.title} className="w-14 h-14" />
            {item.external ? (
              <a
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textBase} font-medium text-sky-900  group-hover:text-gray-100 `}
              >
                {t(item.title)}
              </a>
            ) : (
              <a
                // href={item.path}
                className={`${textBase} font-medium text-sky-900  group-hover:text-gray-100 `}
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

export default SlidingCardsB;

const originalItems = [
  {
    title: "dhaiMurti",
    icon: "/images/AR_DhaiMurti.jpg",
    path: "/dhai-moorti",
  },
  {
    title: "warMemorial",
    icon: "/images/National_War_Memorial.jpg",
    path: "https://nwmm.php-staging.com/",
    external: true,
  },
  {
    title: "policeMemorial",
    icon: "/images/Police_memorial.jpg",
    path: "/docs/National Police Memorial.pdf",
    external: true,
  },
  {
    title: "harGharTiranga",
    icon: "/images/har-ghar-tiranga-1.jpg",
    path: "/docs/Har Ghar Tiranga/hgt.pdf",
    external: true,
  },
  {
    title: "G20",
    icon: "/images/g20.jpg",
    path: "https://www.g20.in/en/index.html",
    external: true,
  },
  {
    title: "arInSports",
    icon: "/images/ar-in-sport.jpg",
    path: "/docs/AR_Sports/Sports Achievement 2023.pdf",
    external: true,
  },
  {
    title: "cyberCrimePortal",
    icon: "/images/cyber-crime-portal.jpg",
    path: "https://cybercrime.gov.in/",
    external: true,
  },

  // { title: "Transport", icon: "/images/g20.jpg" },
];
