import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useQueryMenuAttachment } from "../useHook/query/useQueryMenuAttachment";

// Base64PDFViewer.jsx
function ArRegulationPdfViewer() {
  const savedLanguage = localStorage.getItem("language");
  const { data, isLoading, isError, error } =
    useQueryMenuAttachment("ar_regulation");
  const { t } = useTranslation();

  const hindiData = data?.find((e) => e?.language === "hi");
  const enData = data?.find((e) => e?.language === "en");

  console.log(
    "HINDI",
    hindiData,
    "ENGLISH",
    enData,
    "languahaa",
    savedLanguage
  );

  return (
    <div className="w-screen h-screen bg-gray-300">
      {isLoading ? (
        <div className="w-full text-center my-10">
          <div className="flex flex-col justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
            <p className=" text-[#0b2e1d] dark:text-gray-300">{t("loading")}</p>
          </div>
        </div>
      ) : isError ? (
        <>{error?.message}</>
      ) : data && data?.length > 0 ? (
        <div className="w-full h-full bg-gray-300 ">
          {savedLanguage === "en" ? (
            <iframe
              title="PDF Viewer"
              src={enData?.path}
              // src="/docs/Jaankari Mar 2025_English.pdf"
              className="w-full h-full"
            />
          ) : (
            <iframe
              title="PDF Viewer"
              src={hindiData?.path}
              // src="/docs/Jaankari Mar 2025_Hindi.pdf"
              className="w-full h-full"
            />
          )}
        </div>
      ) : (
        <div className="text-center my-8">
          <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
            {t("noDataAvailable")}
          </div>
        </div>
      )}
    </div>
  );
}

export default ArRegulationPdfViewer;
