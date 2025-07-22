// latest data (Tailwind version)
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryPublication } from "../useHook/query/useQueryPublication";

function Latestdata() {
  //   const dispatch = useDispatch();
  const { t } = useTranslation();

  const { data, isLoading, error } = useQueryPublication();


  //   const { data = [], error = null } = useSelector(state => state.data || {});

  const [selectedImageIndex, setSelectedImageIndex] = useState({});

  // useEffect(() => {
  //   setLoading(true);
  //   // dispatch(fetchdata());
  //   setLoading(false);
  // }, []);

  const getImageAttachments = (publication) => {
    if (!publication) return [];
    if (publication.attachments && Array.isArray(publication.attachments)) {
      return publication.attachments
        .filter((att) => att.file_data && att.file_data.length > 100)
        .map((att) => att.file_data);
    }
    if (publication.imageData) {
      return [publication.imageData];
    }
    return [];
  };

  const handleImageChange = (publicationId, direction) => {
    const images = getImageAttachments(
      data.find((p) => p.content_id === publicationId)
    );
    if (!images.length) return;

    setSelectedImageIndex((prev) => {
      const currentIndex = prev[publicationId] || 0;
      let newIndex =
        direction === "next"
          ? (currentIndex + 1) % images.length
          : (currentIndex - 1 + images.length) % images.length;
      return { ...prev, [publicationId]: newIndex };
    });
  };

  const renderImage = (publication) => {
    const images = getImageAttachments(publication);
    const publicationId = publication?.content_id || 0;
    const currentIndex = selectedImageIndex[publicationId] || 0;

    if (!images.length) {
      return (
        <div className="w-full h-[150px] flex justify-center items-center ">
          <p className="text-[#0b2e1d] m-0">{t("noImageAvailable")}</p>
        </div>
      );
    }

    const imageData = images[currentIndex];
    const src = imageData.startsWith("data:")
      ? imageData
      : `data:image/jpeg;base64,${imageData}`;

    return (
      <div className="relative w-full h-[150px]">
        {images.length > 1 && (
          <div className="absolute inset-0 z-10 flex justify-between items-center">
            <button
              onClick={() => handleImageChange(publicationId, "prev")}
              className="btn btn-sm bg-white bg-opacity-70 px-2"
              aria-label={t("previousImage")}
            >
              &lt;
            </button>
            <button
              onClick={() => handleImageChange(publicationId, "next")}
              className="btn btn-sm bg-white bg-opacity-70 px-2"
              aria-label={t("nextImage")}
            >
              &gt;
            </button>
          </div>
        )}

        <img
          src={src}
          alt={t("newsThumbnail")}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />

        {images.length > 1 && (
          <div className="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
            {t("imageCounter", {
              current: currentIndex + 1,
              total: images.length,
            })}
          </div>
        )}

        <div className="hidden absolute inset-0 justify-center items-center bg-gray-100">
          <p className="text-[#0b2e1d] m-0">{t("imageLoadError")}</p>
        </div>
      </div>
    );
  };

  const renderLoading = () => (
    <div className="w-full text-center my-10 bg-gray-200 min-h-[120px] flex justify-center items-center">
      <div className="flex flex-col justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
        <p className="text-[#0b2e1d]">{t("loading")}</p>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto mt-4  min-h-screen px-4 md:my-6">
      {/* <div
        className="bg-[url(/images/pressRelease.jpg)] mb-6 h-[300px] w-full bg-black bg-cover bg-center bg-no-repeat"
        // style={{ backgroundImage: "url(../../../images/pressRelease.jpg)" }}
      ></div> */}

      <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
        {t("opAcheivement")} &nbsp; ({t("pressReleases")})
      </h1>

      {isLoading ? (
        renderLoading()
      ) : error ? (
        <div className="text-center my-5">
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded">
            {t("error")}: {error?.message}
          </div>
        </div>
      ) : data && data.length > 0 ? (
        [...data]
          ?.sort((a, b) => {
            const dateA = new Date(a?.DATE_UPLOADED ?? 0).getTime();
            const dateB = new Date(b?.DATE_UPLOADED ?? 0).getTime();
            return dateB - dateA; // latest first
          })
          ?.map((publication, index) => (
            <div
              key={publication?.content_id || index}
              className="py-6 bg-gray-200"
            >
              <div className="grid md:grid-cols-3 gap-4 mt:2  ">
                <div className="md:col-span-3 px-5 text-start">
                  <h2 className="text-xl font-medium text-[#0b2e1d]">
                    {publication?.SUBJECT || t("noTitleAvailable")}
                  </h2>
                  <p className=" text-[#0b2e1d] text-start">
                    {publication?.DETAILS
                      ? publication.DETAILS.length > 200
                        ? publication.DETAILS.slice(0, 200) + "..."
                        : publication.DETAILS
                      : t("noDetailsAvailable")}
                    <div
                      className="text-blue-600 cursor-pointer hover:underline"
                      onClick={() =>
                        window.open(
                          `/press-release-deatials/${publication?.CONTENT_ID}`,
                          "_blank"
                        )
                      }
                    >
                      {t("readMore")}
                    </div>
                  </p>
                  <p className="text-sm text-[#0b2e1d]">
                    {publication?.DATE_UPLOADED || t("noDataAvailable")}
                  </p>

                  {/* {publication?.navigate_url && (
                    <a
                      href={publication?.navigate_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 px-3 py-1 border border-blue-500 text-blue-500 rounded hover:bg-blue-500 hover:text-white text-sm"
                    >
                      {t("readMore")}
                    </a>
                  )} */}
                </div>
                {/* <div>{renderImage(publication)}</div> */}
              </div>
              <hr className="my-2 border-gray-300" />
            </div>
          ))
      ) : (
        <div className="text-center my-10">
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded">
            {t("noNewsAvailable")}
          </div>
        </div>
      )}
    </div>
  );
}

export default Latestdata;
