import { useTranslation } from "react-i18next";
import { useQueryNews } from "../useHook/query/useQueryNews";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const News = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useQueryNews();

  console.log({ NEWS_data: data });
  const savedLanguage = sessionStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );

  const newsLang = data?.filter((item) => {
    if (savedLanguage === "hi") {
      return item?.LANGUAGE === "hi";
    } else {
      return item?.LANGUAGE === "en";
    }
  });
  const formatDate = (date) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(date).toLocaleDateString("en-IN", options);
  };

  return (
    <div className="w-[95%] md:w-[75%] mx-auto px-6 py-6 min-h-screen ">
      {/* Header Image */}
      {/* <div
        className="bg-[url('/images/pressRelease.jpg')] w-full h-[380px] bg-cover bg-center bg-no-repeat"
        // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
      ></div> */}

      {/* Page Content */}
      <div className="container mt-5 md:mt-10 mx-auto bg-bgOffWhite py-8 ">
        <div className="flex justify-center">
          <h1 className="text-4xl font-bold mb-8 text-gray-800">
            {t("whatsNew")}
          </h1>
        </div>

        {/* isLoading Spinner */}
        {isLoading ? (
          <div className="w-full text-center my-10">
            <div className="flex flex-col justify-center items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
              <p className=" text-[#0b2e1d] dark:text-gray-300">
                {t("loading")}
              </p>
            </div>
          </div>
        ) : isError ? (
          <>{error?.message}</>
        ) : newsLang && newsLang?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
            {[...newsLang]
              ?.sort((a, b) => {
                const dateA = new Date(a?.DATE_UPLOADED ?? 0).getTime();
                const dateB = new Date(b?.DATE_UPLOADED ?? 0).getTime();
                return dateB - dateA; // latest first
              })
              ?.map((item) => (
                <div
                  className="bg-gray-300 rounded-lg shadow hover:shadow-md transition-all h-full flex flex-col justify-between"
                  key={item?.CONTENT_ID || Math.random().toString()}
                >
                  <div className="p-4 flex flex-col h-full">
                    <div className="mb-2 text-right text-sm text-gray-700">
                      {formatDate(item?.DATE_UPLOADED)}
                    </div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">
                      {item?.SUBJECT ? (
                        <p
                          onClick={
                            () =>
                              window.open(
                                `/news-pdf-viewer/${item?.CONTENT_ID}`,
                                "_blank"
                              )
                            // navigate(`/news-pdf-viewer/${item?.CONTENT_ID}`)
                          }
                          className="text-indigo-600 hover:underline cursor-pointer"
                          target="_self"
                          rel="noopener noreferrer"
                        >
                          {item?.SUBJECT || t("noTitleAvailable")}
                        </p>
                      ) : (
                        <span>{item?.SUBJECT || t("noTitleAvailable")}</span>
                      )}
                    </h5>
                    <div className="text-sm text-gray-700 mt-auto">
                      {item?.DETAILS ? (
                        <p>
                          {item?.DETAILS?.length > 100
                            ? `${item?.DETAILS.substring(0, 100)}...`
                            : item?.DETAILS}
                        </p>
                      ) : (
                        <p>{t("noDescriptionAvailable")}</p>
                      )}
                    </div>
                    {/* {item?.attachments?.length > 0 ? (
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
                    ) : null} */}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center my-8">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
              {t("noDataAvailable")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;
