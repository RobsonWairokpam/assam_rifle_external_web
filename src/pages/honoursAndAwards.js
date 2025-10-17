import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryHonorsAndAwards } from "../useHook/query/useQueryHonorsAndAwards";

const HonoursAndAwards = () => {
  const { t } = useTranslation();
  const { data, isLoading, isError, error } = useQueryHonorsAndAwards();
  const thumbnail = data?.find((item) => item?.type === "thumbnail");
  const pre_independent_data = data?.filter(
    (item) => item?.type === "pre-independent"
  );
  const post_independent_data = data?.filter(
    (item) => item?.type === "post-independent"
  );

  console.log({ thumbnail, pre_independent_data, post_independent_data });

  return (
    <div className="w-full flex min-h-screen  justify-center items-center flex-col px-4 md:px-12 lg:px-20 py-6">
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
        <div className="md:min-w-[70%]  lg:min-w-[72%]   min-h-screen  ">
          <div
            className="w-full   text-center md:mb-6  "
            aria-label="They Did Us Proud"
          >
            <img
              src={thumbnail?.thumbnail}
              alt={thumbnail?.id}
              className="w-full   h-[400px] bg-center bg-no-repeat bg-contain rounded shadow-sm object-contain"
            />
            <h1 className="text-4xl font-bold text-center text-yellow-400 my-6 relative after:content-[''] after:absolute after:bottom-[-0.8rem] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-[#3b5998]">
              {t("honoursAndAwards")}
            </h1>
          </div>
          <div className="md:min-w-[80%] mx-auto px-6 py-5  bg-gray-700">
            <h3 className="text-2xl font-semibold mb-2 text-emerald-400">
              {t("latestAwards")}
            </h3>

            <div className=" bg-opacity-95 shadow-md p-4 rounded-lg">
              {/* Pre-Independence Awards */}
              <h4 className="text-lg font-semibold mb-3 text-gray-200">
                {t("preIndependenceAwards")}
              </h4>
              <div className="overflow-x-auto mb-8">
                <table className=" w-full table-auto border ">
                  <thead className="bg-gray-300 text-gray-700">
                    <tr>
                      <th className="border px-3 py-2">#</th>
                      <th className="border px-3 py-2">{t("award")}</th>
                      <th className="border px-3 py-2">{t("count")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pre_independent_data?.map((item, index) => (
                      <tr key={item?.id} className="text-sm text-gray-200">
                        <td className="border px-3 py-2">{index + 1}.</td>
                        <td className="border px-3 py-2">{item?.award_name}</td>
                        <td className="border px-3 py-2">
                          {item?.number_awards}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Post-Independence Awards */}
              <h4 className="text-lg font-semibold mb-3 text-gray-200">
                {t("postIndependenceAwards")}
              </h4>
              <div className="overflow-x-auto">
                <table className=" w-full table-auto border ">
                  <thead className="bg-gray-300 text-gray-700">
                    <tr>
                      <th className="border px-3 py-2">#</th>
                      <th className="border px-3 py-2">{t("award")}</th>
                      <th className="border px-3 py-2">{t("count")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {post_independent_data?.map((item, index) => (
                      <tr key={item?.id} className="text-sm text-gray-200">
                        <td className="border px-3 py-2">{index + 1}.</td>
                        <td className="border px-3 py-2">{item?.award_name}</td>
                        <td className="border px-3 py-2">
                          {item?.number_awards}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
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
};

export default HonoursAndAwards;
