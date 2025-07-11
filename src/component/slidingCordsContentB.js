import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getTextSizeForbase } from "../utils/textSize";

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
    <div className="overflow-hidden  pr-4 pl-2">
      <div
        ref={scrollRef}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2"
      >
        {originalItems.map((item, index) => (
          <div
            key={index}
            className="w-[260px] flex-shrink-0 bg-bgOffWhite shadow-md border flex items-center px-3 py-2 gap-4 rounded"
          >
            <img src={item.icon} alt={item.title} className="w-14 h-14" />
            {item.external ? (
              <a
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textBase} font-medium text-sky-900 hover:underline`}
              >
                {t(item.title)}
              </a>
            ) : (
              <a
                href={item.path}
                className={`${textBase} font-medium text-sky-900 hover:underline`}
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
