import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryFeaturePhoto } from "../useHook/query/useQueryFeaturePhoto";

const FeaturedPhotos = () => {
  const { data, isLoading, isError, error } = useQueryFeaturePhoto();
  const { t, i18n } = useTranslation();

  // const { photos = [], loading = false, error = null } = useSelector(
  //   state => state.featuredPhotos || {}
  // );

  const [activeIndex, setActiveIndex] = useState(0);

  const fallbackImages = [
    { src: "/docs/img-compressed/carrosal1-assam.jpg", alt: t("photo1") },
    { src: "/docs/img-compressed/carrosal2-assam.jpg", alt: t("photo2") },
    { src: "/docs/img-compressed/carrosal3-assam.jpg", alt: t("photo3") },
    { src: "/docs/img-compressed/carrosal4-assam.jpg", alt: t("photo4") },
    { src: "/docs/img-compressed/carrosal5-assam.jpg", alt: t("photo5") },
    { src: "/docs/img-compressed/carrosal6-assam.jpg", alt: t("photo6") },
  ];

  // useEffect(() => {
  //   dispatch(fetchFeaturedPhotos());
  // }, [dispatch]);

  const displayImages = data?.length > 0 ? data : fallbackImages;

  const handleImageError = (e) => {
    e.target.src = "/images/placeholder.jpg";
    e.target.onerror = null;
  };

  return (
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen ">
      {/* Title */}
      <div className="text-center my-8">
        <h1 className="text-3xl font-semibold text-gray-300">
          {t("featuredPhotos")}
        </h1>
      </div>

      <div className="bg-gray-300 shadow-md rounded-lg p-6">
        {/* Loading State */}
        {isLoading && (
          <div className="text-center my-8">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500 mx-auto mb-3"></div>
            <p className="text-gray-600">{t("loadingFeaturedPhotos")}</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-yellow-100 text-yellow-800 p-4 rounded-md mb-6">
            <strong>{t("couldNotLoadPhotos")}</strong>
            <p>
              {error?.message}. {t("showingDefaultPhotos")}
            </p>
          </div>
        )}

        {/* Carousel */}
        {!isLoading && (
          <div className="overflow-hidden rounded-lg">
            <div className="relative w-full h-[540px]">
              <img
                src={displayImages[activeIndex]?.src}
                alt={displayImages[activeIndex]?.alt}
                className="w-full h-full md:h-[540px] lg:h-[540px] object-fill transition duration-500 object-top opacity-80"
                onError={handleImageError}
              />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <button
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + displayImages?.length) %
                        displayImages?.length
                    )
                  }
                  className="bg-gray-200 bg-opacity-70 hover:bg-opacity-100 text-gray-700 px-3 py-1 rounded-full shadow"
                >
                  ‹
                </button>
                <button
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % displayImages?.length)
                  }
                  className="bg-gray-200 bg-opacity-70 hover:bg-opacity-100 text-gray-700 px-3 py-1 rounded-full shadow"
                >
                  ›
                </button>
              </div>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {displayImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full ${
                      i === activeIndex ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  ></button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Download Section */}
        {!isLoading && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              {t("downloadPhotos")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {displayImages?.map((image, index) => (
                <div key={index} className="text-center">
                  <img
                    src={image?.src}
                    alt={image?.alt}
                    className="rounded shadow-md w-full h-50 object-fill mb-2"
                    onError={handleImageError}
                  />
                  <a
                    href={image?.src}
                    download={`featured-photo-${index + 1}.jpg`}
                    className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
                  >
                    <i className="bi bi-download"></i>
                    {t("download")}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Photos */}
        {!isLoading && displayImages?.length === 0 && (
          <div className="text-center mt-10 text-gray-500">
            <i className="bi bi-camera-fill text-4xl mb-3"></i>
            <p>{t("noPhotosAvailable")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeaturedPhotos;
