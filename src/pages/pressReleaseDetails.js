import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQueryPressReleaseById } from "../useHook/query/useQueryPressReleaseById";

function PressReleaseDetails() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { data, isLoading, error, isError } = useQueryPressReleaseById(id);

  const imagedata = data?.rData?.rData?.[0]?.ATTACHMENT || "";
  const attachmentName = data?.rData?.rData?.[0]?.ATTACHMENT_NAME || "";

  // Check file extension for image type (support png, jpg, jpeg, gif, bmp, webp, svg)
  let imageType = "jpeg";
  if (attachmentName.match(/\.png$/i)) imageType = "png";
  else if (attachmentName.match(/\.jpg$/i)) imageType = "jpg";
  else if (attachmentName.match(/\.jpeg$/i)) imageType = "jpeg";
  else if (attachmentName.match(/\.gif$/i)) imageType = "gif";
  else if (attachmentName.match(/\.bmp$/i)) imageType = "bmp";
  else if (attachmentName.match(/\.webp$/i)) imageType = "webp";
  else if (attachmentName.match(/\.svg$/i)) imageType = "svg+xml";

  const isValidBase64 = imagedata.length > 100;



  return (
    <div className="py-10 min-h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-extrabold text-blue-900 mb-8 text-center tracking-tight drop-shadow-sm">
          {t("AchievementDetails")}
        </h1>
        {isLoading ? (
          <div className="w-full h-96 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-500 text-lg">{t("loading")}</p>
            </div>
          </div>
        ) : isError ? (
          <div className="w-full h-96 flex items-center justify-center text-red-600 text-lg">
            {error?.message || t("Something went wrong")}
          </div>
        ) : isValidBase64 ? (
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-6">
            <div className="w-full flex items-center justify-center">
            <img
                src={`data:image/${imageType};base64,${imagedata}`}
                alt="Press Release Preview"
                className="max-h-96 rounded-lg shadow-md border border-gray-200 object-contain"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-blue-900 mb-2">
                {data?.rData?.rData?.[0]?.SUBJECT || t("No Subject")}
              </h2> <p className="text-gray-700 text-base">
                {data?.rData?.rData?.[0]?.DATE_UPLOADED || t("No details available.")}
              </p>
              <p className="text-gray-700 text-base">
                {data?.rData?.rData?.[0]?.DETAILS || t("No details available.")}
              </p>
              <div className="mt-2 text-sm text-gray-500">
                <span className="font-semibold">{t("Attachment")}:</span> {data?.rData?.rData?.[0]?.ATTACHMENT_NAME || t("No attachment name")}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-96 flex items-center justify-center text-gray-600 text-lg">
            {t("No valid image found.")}
          </div>
        )}
      </div>
    </div>
  );
}

export default PressReleaseDetails;
