import { useEffect, useState, useRef } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import "../css/carousel.css";

const Carousel = ({ images, t }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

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
  }, [isHovered, currentIndex]);

  return (
    <section className="bg-gray-900 text-white py-10 px-4 md:px-12 border-t border-white/20">
      <div className="text-center mb-4">
        <h2 className="text-xl md:text-2xl font-semibold text-white">
          {t("featureTittle")}
        </h2>
        <p className="text-sm text-gray-400 mt-1">{t("featureSubTittle")}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center md:pl-20">
        {/* Carousel */}
        <div
          className="md:col-span-1 relative overflow-hidden select-none flex justify-center items-center md:pr-10"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative w-full h-[280px] md:h-[500px] ">
            {images.map((src, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <img
                  src={src}
                  alt={t("carouselImage", { number: index + 1 })}
                  className="absolute top-1/2 left-1/2 w-full h-full object-top object-fill transform -translate-x-1/2 -translate-y-1/2 opacity-80"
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
            {" "}
            <IoIosArrowBack className="text-white absolute " />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 hover:bg-black/50 rounded-full w-10 h-10 flex items-center justify-center md:mr-10 text-white z-20"
            aria-label="Next Slide"
          >
            {" "}
            <IoIosArrowForward className="text-white absolute " />
          </button>
        </div>

        {/* Right Side Content */}
        {/* Featured Videos & Photos Section */}
        <div className="w-full h-[500px] rounded shadow-sm flex flex-col gap-2 md:pr-20">
          {/* Top Half - Featured Videos */}
          <div className="relative h-1/2 overflow-hidden rounded bg-white p-1">
            <img
              src="/images/features-videos.jpg"
              alt={t("featuredVideos")}
              className="absolute top-0 left-0 w-full h-full object-cover rounded"
              draggable={false}
            />
            <div className="relative z-10 flex justify-center items-center h-full ">
              <a
                href="/featured-videos"
                className="text-white hover:text-white px-4 py-2 rounded transition bg-yellow-500/60 hover:bg-yellow-500/80"
                // style={{
                //   backgroundColor: "rgba(57, 54, 47, 0.7)",
                //   backdropFilter: "blur(4px)",
                // }}
              >
                {t("View Featured Videos")}
              </a>
            </div>
          </div>

          {/* Bottom Half - Featured Photos */}
          <div className="relative h-1/2 overflow-hidden rounded bg-white p-1">
            <img
              src="/images/features-photos.jpg"
              alt={t("featuredPhotos")}
              className="absolute top-0 left-0 w-full h-full object-cover rounded"
              draggable={false}
            />
            <div className="relative z-10 flex justify-center items-center h-full">
              <a
                href="/featured-photos"
                className="text-white hover:text-white px-4 py-2 rounded transition bg-yellow-500/60 hover:bg-yellow-500/80"

                // style={{
                //   backgroundColor: "rgba(73, 65, 61, 0.7)",
                //   backdropFilter: "blur(4px)",
                // }}
              >
                {t("View Featured Photos")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Carousel;
