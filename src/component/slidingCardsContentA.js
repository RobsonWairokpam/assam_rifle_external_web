import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { getTextSizeForbase } from "../utils/textSize";

const CARD_WIDTH = 260;
const GAP = 16;
const SCROLL_AMOUNT = CARD_WIDTH + GAP;
const CARDS_VISIBLE = 6;

function SlidingCards() {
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
    <div className="overflow-hidden pr-4 pl-2">
      <div
        ref={scrollRef}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide py-2 px-2"
      >
        {originalItems.map((item, index) => (
          <div
            key={index}
            className="w-[260px] flex-shrink-0 bg-bgOffWhite shadow-md border flex items-center px-3  py-2 gap-4 rounded"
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

export default SlidingCards;

const originalItems = [
  { title: "aresa", icon: "/images/icons/ARESA.png", path: "/aresa" },
  { title: "arwwa", icon: "/images/icons/ARWWA.png", path: "/arwwa" },
  { title: "argis", icon: "/images/icons/logo_01.webp", path: "/argis" },
  { title: "warb", icon: "/images/icons/WARB.jpeg", path: "/warb" },
  {
    title: "AR-SPARSH",
    icon: "/images/icons/logo_01.webp",
    path: "https://play.google.com/store/apps/details?id=com.arsparsh.ars&hl=en_IN",
    external: true,
  },
  {
    title: "Hospitals",
    icon: "/images/icons/hospital.png",
    path: "http://170.170.170.20:8055/docs/ayushman%20caf/CGHS-EMPANELED-HCOs-FOR-CONVERGENCE-SCHEME.pdf",
    external: true,
  },
  { title: "FAQs", icon: "/images/icons/faq.png", path: "/faqs-ayushman" },
  {
    title: "Honor & Awards",
    icon: "/images/icons/award-icon-2.jpg",
    path: "/honours-and-awards",
  },
  {
    title: "procurement",
    icon: "/images/icons/Procurement.png",
    path: "https://eprocure.gov.in/cppp/tendersearch/cpppdata",
    external: true,
  },
  // { title: "Transport", icon: "/images/g20.jpg" },
];
