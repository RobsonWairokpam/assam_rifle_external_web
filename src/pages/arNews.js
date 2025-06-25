// Converted from Bootstrap to Tailwind CSS
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQueryARNews } from "../useHook/query/useQueryARNews";

const ARNews = () => {
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const { data, isLoading, error } = useQueryARNews();

  const openNewsModal = (item) => {
    setSelectedNews(item);
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen  ">
      {/* Header Section */}
      <div
        className="bg-[url('/images/pressRelease.jpg')]  w-full h-[380px] bg-cover bg-center bg-no-repeat"
        // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
      ></div>

      <div className="bg-gray-900  my-4">
        {/* Title */}
        <div className="text-center my-8 ">
          <h1 className="text-3xl font-semibold text-yellow-400">{t("news")}</h1>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-200">{t("loadingNews")}</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center text-red-600 bg-red-100 p-4 rounded shadow">
            {t("error")}: {error.message || error.toString()}
          </div>
        )}

        {/* News List */}
        {!isLoading && data?.rData?.newsList?.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
            {data.rData.newsList.map((news, index) => (
              <div
                key={index}
                className="bg-gray-300 shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                {news.attachments?.[0]?.file_data ? (
                  <img
                    src={`data:image/jpeg;base64,${news.attachments[0].file_data}`}
                    alt={news.subject}
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-40 bg-gray-600 text-gray-500">
                    {t("noImage")}
                  </div>
                )}
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {news.subject}
                  </h2>
                  <p className="text-sm text-gray-700 mt-2">
                    {news.details?.slice(0, 100)}...
                  </p>
                  <p className="text-xs text-gray-700 mt-3">
                    {t("publishedOn")}:{" "}
                    {new Date(news.date_uploaded).toLocaleDateString()}
                  </p>
                  <button
                    onClick={() => openNewsModal(news)}
                    className="mt-4 inline-block bg-transparent text-gray-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-600 hover:text-white text-sm"
                  >
                    {t("readMore")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No News */}
        {!isLoading &&
          (!data?.rData?.newsList || data.rData.newsList.length === 0) && (
            <div className="text-center text-gray-600 py-12">
              <h3 className="text-lg font-semibold">{t("noNewsAvailable")}</h3>
              <p>{t("checkBackLater")}</p>
            </div>
          )}

        {/* Modal */}
        {showModal && selectedNews && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-gray-200 rounded-lg p-6 max-w-2xl w-full relative">
              <button
                className="absolute top-2 text-2xl font-bold right-2 bg-transparent border-none text-gray-700 hover:text-gray-900"
                onClick={handleCloseModal}
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold mb-4 mr-2 px-5">
                <span className=" text-gray-700">
                  {selectedNews.subject || t("newsDetails")}
                </span>
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {selectedNews.details || t("noDetailsAvailable")}
              </p>
              {selectedNews.date_uploaded && (
                <p className="text-sm text-gray-600 mt-4">
                  <i>
                    {t("publishedOn")}:{" "}
                    {new Date(selectedNews.date_uploaded).toLocaleDateString()}
                  </i>
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ARNews;
