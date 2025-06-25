import React from "react";
import { useTranslation } from "react-i18next";

const FAQsAyushman = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-[1200px] w-4/5 mx-auto p-6">
      <div
        className="bg-[url('/images/faq.jpg')] bg-black bg-cover bg-center bg-no-repeat rounded-lg h-[380px] mb-8 shadow-md"
        // style={{ backgroundImage: "url('/images/faq.jpg')" }}
        aria-label={t("faqs.bannerAriaLabel")}
      ></div>

      <div className="bg-gray-100 rounded-lg p-8 shadow">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 relative">
            Ayushman CAPF {t("faqs.title")}
            <span className="absolute -bottom-2 left-0 w-[60px] h-[3px] bg-[#3b5998]"></span>
          </h1>

          <a
            href="/docs/ayushman caf/AB-CAPF-FAQs.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4"
          >
            <img
              src="/images/pdf-thumbnail.png"
              alt="PDF Preview"
              className="rounded shadow-sm max-h-[400px] object-cover"
            />
          </a>

          <h6 className="text-lg font-medium mb-3">Ayushman CAPF (FAQs)</h6>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/docs/ayushman caf/AB-CAPF-FAQs.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary flex items-center gap-2 border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50"
            >
              <i className="bi bi-box-arrow-up-right"></i>
              {t("view")}
            </a>
            <a
              href="/docs/ayushman caf/AB-CAPF-FAQs.pdf"
              download
              className="btn btn-primary flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              <i className="bi bi-download"></i>
              {t("download")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQsAyushman;
