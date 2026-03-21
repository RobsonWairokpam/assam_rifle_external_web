import { useParams } from "react-router-dom";
import { useQueryArRecruitmentsById } from "../useHook/query/useQueryArRecruitmentById";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

// Base64PDFViewer.jsx
function ARRecruitmentsPDFViewer() {
  const { id } = useParams();
  console.log("contentId:", id);
  const { t } = useTranslation();
  const { data, isLoading, error, isError } = useQueryArRecruitmentsById(id);
  console.log("datapdfsfsfsf:", data);
  const pdfBase64 = data?.rData?.rData?.[0]?.ATTACHMENT || "";
  console.log("datap________", pdfBase64);

  const [attachmentUrl, setAttachmentUrl] = useState(null);

  const base64ToBlobUrl = (base64Data) => {
    const byteCharacters = atob(base64Data);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    const blob = new Blob(byteArrays, { type: "application/pdf" });
    return URL.createObjectURL(blob);
  };

  useEffect(() => {
    if (
      pdfBase64 &&
      (pdfBase64.startsWith("data:application/pdf;base64,") ||
        pdfBase64.startsWith("application/pdf;base64,"))
    ) {
      const base64 = pdfBase64.includes(",")
        ? pdfBase64.split(",")[1]
        : pdfBase64.replace("application/pdf;base64,", "");
      const blobUrl = base64ToBlobUrl(base64);
      setAttachmentUrl(blobUrl);

      return () => {
        URL.revokeObjectURL(blobUrl); // cleanup
      };
    } else {
      setAttachmentUrl(null); // reset if invalid
    }
  }, [pdfBase64]);

  console.log("datap________--q0q00q", attachmentUrl);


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
        // <div className="w-full h-full bg-gray-300 ">
        //   {pdfBase64.startsWith("application/pdf;base64,") ? (
        //     <iframe
        //       title="PDF Viewer"
        //       src={`data:${pdfBase64}`}
        //       className="w-full h-full"
        //     />
        //   ) :  (
        //     <iframe
        //       title="PDF Viewer"
        //       src={`data:application/pdf;base64,${pdfBase64}`}
        //       className="w-full h-full"
        //     />
        //   ) }
        // </div>
        <div className="w-full h-full bg-gray-300 ">
          {/* {pdfBase64.startsWith("application/pdf;base64,") ? ( */}
          {/* <iframe
            title="PDF Viewer"
            // src={`data:${pdfBase64}`}
            src={
              pdfBase64.startsWith("data")
                ? pdfBase64
                : pdfBase64.startsWith("application")
                ? `data:${pdfBase64}`
                : `data:application/video;base64,${pdfBase64}`
            }
            className="w-full h-full"
          /> */}
          <iframe
            title="PDF Viewer"
            src={attachmentUrl}
         
            className="w-full h-full"
          />
        
        </div>
      )}
    </div>
  );
}

export default ARRecruitmentsPDFViewer;
