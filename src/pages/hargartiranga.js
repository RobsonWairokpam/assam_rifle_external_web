import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryHarGharTiranga } from "../useHook/query/useQueryHarGharTiranga";

const HarGharTiranga = () => {
  const { t } = useTranslation();
  const { data, error, isError, isLoading } = useQueryHarGharTiranga();
  console.log({ adagcahavhgahavhgav: data });

  return (
    <div className="py-10 min-h-screen ">
      <div className="max-w-7xl min-h-[600px] bg-bgOffWhite mx-auto p-6">
        <h1 className="text-3xl font-extrabold text-gray-900 m-3 text-center tracking-tight drop-shadow-sm">
          {t("harGharTiranga")}
        </h1>
        {/* <video width="100%" height="auto" controls>
                  <source
                    src={`${base_url}/featuredVideos/619b39cd-47b5-470f-9a87-10cfb84751a0.mp4`}
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video> */}
        {isLoading ? (
          <div className="w-full h-96 flex items-center bg-bgOffWhite justify-center">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-500 text-lg">{t("loading")}</p>
            </div>
          </div>
        ) : isError ? (
          <div className="w-full bg-bgOffWhite h-96 flex items-center justify-center text-red-600 text-lg">
            {error?.message || t("Something went wrong")}
          </div>
        ) : data ? (
          <div className="bg-bgOffWhite  p-6 grid grid-cols-12 gap-4">
            {data?.map((e, index) => (
              <div
                key={index}
                className="col-span-12 md:col-span-6 lg:col-span-3 bg-bgOffWhite"
              >
                <div className="h-52 flex flex-col justify-between">
                  {" "}
                  {/* Common height */}
                  <video className="w-full h-48 object-cover" controls>
                    <source
                      // src={`${base_url}${e.ATTACHMENT}`}
                       src={
                          e.ATTACHMENT.startsWith("data")
                            ? e.ATTACHMENT
                            : e.ATTACHMENT.startsWith("application")
                            ? `data:${e.ATTACHMENT}`
                            : e.ATTACHMENT.startsWith(
                                "/"
                              )?
                            `${e.ATTACHMENT}`: e.ATTACHMENT.startsWith(
                                "http"
                              )?`${e.ATTACHMENT}`:`data:application/video;base64,${e.ATTACHMENT}`
                             
                        }
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                  <p className="mt-2 text-sm text-gray-900">{e.ATTACHMENT_NAME}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-96 flex items-center justify-center text-gray-600 text-lg">
            {t("No valid image found.")}
          </div>
        )}
      </div>
    </div>
  );
};

export default HarGharTiranga;
