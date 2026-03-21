import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryMenuAttachment } from "../useHook/query/useQueryMenuAttachment";

const RTIInformation = () => {
  const { t } = useTranslation();
const { data, isLoading, isError, error } = useQueryMenuAttachment("rti");
  return (
    <div className="py-6 mt-6 ">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Image Section */}
        <div className="mb-6">
          <div
            className="bg-[url('/images/rit_03.jpg')] w-full h-[540px] bg-cover bg-bottom rounded-xl shadow-sm mx-auto"
            // style={{ backgroundImage: "url('/images/press-releases.jpg')" }} // update image if needed
          ></div>
        </div>

        {/* Content Card Section */}
        <div className=" shadow-sm rounded-lg p-6 mb-10">
          <h1 className="text-4xl font-bold text-center text-yellow-400 my-6 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#3b5998]">
            {t("rtiInfo")}
          </h1>

          {isLoading ? (
            <div className="w-full text-center my-10">
              <div className="flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
                <p className=" text-[#0b2e1d] dark:text-gray-300">
                  {t("loading")}
                </p>
              </div>
            </div>
          ) : isError ? (
            <>{error?.message}</>
          ) : data && data?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:px-20">
              {data?.map((e, i) => (
                <div className="flex flex-col">
                  <a
                    href="/docs/ayushman caf/AB-CAPF-FAQs.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-4"
                  >
                    <img
                      src="/images/pdf-thumbnail.png"
                      alt="PDF Preview"
                      className="rounded shadow-sm max-h-[360px] object-cover"
                    />
                  </a>
                  <h6 className="text-lg font-medium mb-3 text-gray-800">
                    {e?.subject}
                  </h6>
                  <div className="flex flex-wrap gap-4  justify-center">
                    <a
                      href={e?.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary flex items-center gap-2 border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50"
                    >
                      <i className="bi bi-box-arrow-up-right"></i>
                      {t("view")}
                    </a>
                    <a
                      href={e?.path}
                      download
                      className="btn btn-primary flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      <i className="bi bi-download"></i>
                      {t("download")}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center my-8">
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
                {t("noDataAvailable")}
              </div>
            </div>
          )}

          {/* Placeholder for additional content */}
          <div className="mt-10"></div>
        </div>
      </div>
    </div>
  );
};

export default RTIInformation;
