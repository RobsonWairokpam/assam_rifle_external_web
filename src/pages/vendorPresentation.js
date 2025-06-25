import React from "react";
import { useTranslation } from "react-i18next";

const VendorPresentation = () => {
  const { t } = useTranslation();

  return (
    <div className="vendor-page py-8  min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header Image Section */}
        <div className="mb-6">
          <div
            className="bg-[url('/images/vendor-presentation.jpg')] w-full h-64 bg-cover bg-center rounded shadow-sm mx-auto"
            // style={{
            //   backgroundImage: "url('/images/vendor-presentation.jpg')",
            // }}
            aria-label={t("vendorPresentation")}
          ></div>
        </div>

        {/* Content Card Section */}
        <div className="bg-gray-700 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
            {t("vendorPresentation")}
          </h1>

          <p className="mb-2 text-emerald-400 font-medium">
            {t("vendorPresentationNotice")}:
          </p>

          <div className="vendor-content text-gray-200">
            <p className="mb-4">{t("vendorPresentationMessage")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorPresentation;
