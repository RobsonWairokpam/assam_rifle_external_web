import { useParams } from "react-router-dom";
import { useQueryArRecruitmentsById } from "../useHook/query/useQueryArRecruitmentById";
import { useTranslation } from "react-i18next";

// Base64PDFViewer.jsx
function ARRecruitmentsPDFViewer() {
  const { id } = useParams();
  console.log("contentId:", id);
  const { t } = useTranslation();
  const { data, isLoading, error, isError } = useQueryArRecruitmentsById(id);
  console.log("datapdfsfsfsf:", data);
  const pdfBase64 = data?.rData?.rData?.[0]?.ATTACHMENT || "";
  console.log("datap________", pdfBase64);

  return (
    <div className="w-screen h-screen bg-gray-300">
      {isLoading ? (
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
      ) : (
        <div className="w-full h-full bg-gray-300 ">
          {pdfBase64.startsWith("application/pdf;base64,") ? (
            <iframe
              title="PDF Viewer"
              src={`data:${pdfBase64}`}
              className="w-full h-full"
            />
          ) :  (
            <iframe
              title="PDF Viewer"
              src={`data:application/pdf;base64,${pdfBase64}`}
              className="w-full h-full"
            />
          ) }
        </div>
      )}
    </div>
  );
}

export default ARRecruitmentsPDFViewer;
