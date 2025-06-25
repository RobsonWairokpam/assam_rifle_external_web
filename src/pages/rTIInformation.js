import React from "react";
import { useTranslation } from "react-i18next";

const RTIInformation = () => {
  const { t } = useTranslation();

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

          <div className="grid md:grid-cols-2 gap-8">
            {/* First PDF Block */}
            <div className="flex flex-col items-center text-center">
              <a
                href="/docs/RTI/CENTRAL PUBLIC INFO OFFICERS NEW.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/pdf-thumbnail.png"
                  alt="PDF Preview"
                  className="rounded shadow-sm mb-3 max-h-[400px] object-cover"
                />
              </a>
              <h6 className="text-lg font-medium mb-3 text-gray-200">
                Central Public Information Officers & 1st Appellate Authorities in AR
              </h6>
              <div className="flex gap-3">
                <a
                  href="/docs/RTI/CENTRAL PUBLIC INFO OFFICERS NEW.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50"
                >
                  <i className="bi bi-box-arrow-up-right"></i>
                  {t("view")}
                </a>
                <a
                  href="/docs/RTI/CENTRAL PUBLIC INFO OFFICERS NEW.pdf"
                  download
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  <i className="bi bi-download"></i>
                  {t("download")}
                </a>
              </div>
            </div>

            {/* Second PDF Block */}
            <div className="flex flex-col items-center text-center">
              <a
                href="/docs/RTI/Exception of AR under RTI ACT.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/pdf-thumbnail.png"
                  alt="PDF Preview"
                  className="rounded shadow-sm mb-3 max-h-[400px] object-cover"
                />
              </a>
              <h6 className="text-lg font-medium mb-3 text-gray-200">
                Exception of Assam Rifles under Right To Information ACT 2005
              </h6>
              <div className="flex gap-3">
                <a
                  href="/docs/RTI/Exception of AR under RTI ACT.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50"
                >
                  <i className="bi bi-box-arrow-up-right"></i>
                  {t("view")}
                </a>
                <a
                  href="/docs/RTI/Exception of AR under RTI ACT.pdf"
                  download
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  <i className="bi bi-download"></i>
                  {t("download")}
                </a>
              </div>
            </div>
          </div>

          {/* Placeholder for additional content */}
          <div className="mt-10"></div>
        </div>
      </div>
    </div>
  );
};

export default RTIInformation;
