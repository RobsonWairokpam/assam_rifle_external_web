import { useTranslation } from "react-i18next";
import { useQueryNews } from "../useHook/query/useQueryNews";

const News = () => {
  const { t } = useTranslation();

  const { data, isLoading, isError, error } = useQueryNews();
  

  const formatDate = (date) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(date).toLocaleDateString("en-IN", options);
  };

  return (
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen ">
      {/* Header Image */}
      <div
        className="bg-[url('/images/pressRelease.jpg')] w-full h-[380px] bg-cover bg-center bg-no-repeat"
        // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
      ></div>

      {/* Page Content */}
      <div className="container mt-5 md:mt-10 mx-auto  py-8 ">
        <div className="flex justify-center">
          <h1 className="text-4xl font-bold mb-8 text-yellow-400">
            {t("whatsNew")}
          </h1>
        </div>

        {/* isLoading Spinner */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center my-12">
            <svg
              className="animate-spin h-8 w-8 text-indigo-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              ></path>
            </svg>
            <p className="mt-4 text-gray-200">{t("isLoading")}</p>
          </div>
        ) : data && data?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...data]
              ?.sort((a, b) => {
                const dateA = new Date(a?.date_uploaded ?? 0).getTime();
                const dateB = new Date(b?.date_uploaded ?? 0).getTime();
                return dateB - dateA; // latest first
              })
              ?.map((item) => (
                <div
                  className="bg-gray-300 rounded-lg shadow hover:shadow-md transition-all h-full flex flex-col justify-between"
                  key={item?.content_id || Math.random().toString()}
                >
                  <div className="p-4 flex flex-col h-full">
                    <div className="mb-2 text-right text-sm text-gray-700">
                      {formatDate(item?.date_uploaded)}
                    </div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">
                      {item?.navigate_url ? (
                        <a
                          href={item?.navigate_url}
                          className="text-indigo-600 hover:underline"
                          target="_self"
                          rel="noopener noreferrer"
                        >
                          {item?.subject || t("noTitleAvailable")}
                        </a>
                      ) : (
                        <span>{item?.subject || t("noTitleAvailable")}</span>
                      )}
                    </h5>
                    <div className="text-sm text-gray-700 mt-auto">
                      {item?.details ? (
                        <p>
                          {item?.details.length > 100
                            ? `${item?.details.substring(0, 100)}...`
                            : item?.details}
                        </p>
                      ) : (
                        <p>{t("noDescriptionAvailable")}</p>
                      )}
                    </div>
                    {item?.attachments.length > 0 ? (
                      <div className="text-sm text-gray-700 mt-auto">
                        {item.attachments.map((e, index) => {
                          const base64 = e?.file_data || "";
                          const fileName =
                            e?.file_name || t("noFileNameAvailable");

                          // Determine MIME type
                          let mimeType = "";
                          if (base64.startsWith("JVBER")) {
                            mimeType = "application/pdf";
                          } else if (base64.startsWith("/9j")) {
                            mimeType = "image/jpeg";
                          } else if (base64.startsWith("iVBOR")) {
                            mimeType = "image/png";
                          } else {
                            return (
                              <p key={index}>{fileName} (Unsupported format)</p>
                            );
                          }

                          // Decode base64 to binary
                          const byteCharacters = atob(base64);
                          const byteNumbers = Array.from(byteCharacters).map(
                            (char) => char.charCodeAt(0)
                          );
                          const byteArray = new Uint8Array(byteNumbers);
                          const blob = new Blob([byteArray], {
                            type: mimeType,
                          });
                          const blobUrl = URL.createObjectURL(blob);

                          return (
                            <p key={index}>
                              <a
                                href={blobUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                              >
                                {fileName}
                              </a>
                            </p>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center my-8">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
              {t("noUpdatesAvailable")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
