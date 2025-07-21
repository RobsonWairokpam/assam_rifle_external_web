import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

// Base64PDFViewer.jsx
function JankariPDFViewer() {
  const { id } = useParams();
  console.log("contentId:", id);
   const savedLanguage = localStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
;

  return (
    <div className="w-screen h-screen bg-gray-300">
      {/* {isLoading ? (
        <div className="w-full text-center my-10">
          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
            <p className="text-gray-500">{t("loading")}</p>
          </div>
        </div>
      ) : isError ? (
        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
          {error?.message}
        </div>
      ) : ( */}
        <div className="w-full h-full bg-gray-300 ">
          {savedLanguage==="en" || currentLanguage==="en" ? (
            <iframe
              title="PDF Viewer"
              src="/docs/Jaankari Mar 2025_English.pdf"
              className="w-full h-full"
            />
          ) :  (
            <iframe
              title="PDF Viewer"
              src="/docs/Jaankari Mar 2025_Hindi.pdf"
              className="w-full h-full"
            />
          ) }
        </div>
      {/* )} */}
    </div>
  );
}

export default JankariPDFViewer;
