import React from "react";
import { useTranslation } from "react-i18next";
import "../css/arPoliciesAndActs.css"; // Assuming you have a CSS file for styles

const ArPoliciesAndActs = () => {
  const { t } = useTranslation();

  return (
    <div className="py-8  min-h-screen mt-20">
      <div className="max-w-6xl mx-auto ">
        {/* Header Image Section */}
        <div className="mb-8">
          <div className=" bg-press-release w-full h-[480px] bg-top bg-cover bg-center rounded-xl shadow-sm mx-auto" />
        </div>

        {/* Card Section */}
        <div className="bg-gray-700 rounded-lg shadow-md mb-10">
          <div className="p-6">
            <h1 className="text-4xl font-bold text-center text-yellow-400 my-6 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#3b5998]">
              {t("arPolicies")}
            </h1>

            {/* PDF Preview */}
            <div className="flex flex-col items-center justify-center mt-6">
              <a
                href="/docs/policy/Assam_Rifles_Regulation_english.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/pdf-thumbnail.png"
                  alt="PDF Preview"
                  className="rounded shadow-sm mb-4 max-h-[400px] object-cover"
                />
              </a>
              <h6 className="text-lg text-white font-medium mb-4">
                Assam Rifles Regulation 2016
              </h6>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <a
                  href="/docs/policy/Assam_Rifles_Regulation_english.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-blue-200 hover:text-gray-300 text-blue-400 hover:bg-gray-700 px-4 py-2 rounded transition"
                >
                  <i className="bi bi-box-arrow-up-right"></i>
                  {t("view")}
                </a>
                <a
                  href="/docs/policy/Assam_Rifles_Regulation_english.pdf"
                  download
                  className="flex items-center gap-2 bg-blue-500 text-white hover:bg-blue-700 px-4 py-2 rounded transition hover:text-gray-300"
                >
                  <i className="bi bi-download hover:text-gray-100"></i>
                  {t("download")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArPoliciesAndActs;
