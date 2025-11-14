import React from "react";
import { useTranslation } from "react-i18next";
import { useQueryMenuAttachment } from "../useHook/query/useQueryMenuAttachment";

const ARESAPdfs = () => {
  const { t } = useTranslation();
  const { data, isLoading, isError, error } = useQueryMenuAttachment("aresa");

  const description = data?.find(
    (e) => e.sub_menu_name === "aresa_description"
  );
  const links = data?.filter(
    (e) => e.sub_menu_name === "" || e.sub_menu_name === null
  );

  return (
    <div className="max-w-6xl mx-auto min-h-screen  w-full py-6">
      <div className="mb-8  min-w-[90%] md:min-w-[70%]  p-5 md:p-10 ">
        {/* <div
        className="h-[400px] bg-black bg-[url('/images/features-photos.jpg')] bg-cover bg-center bg-no-repeat rounded-md mb-6 shadow-lg overflow-hidden"
        aria-label={t("aresaTitle")}
      ></div> */}

        <div className="flex flex-col items-center mb-10">
          <img
            src={description?.path}
            alt="Chairman"
            className="h-auto w-full max-w-[150px] bg-white/90 p-1 shadow-md rounded"
          />
          <h1 className="text-3xl font-bold text-center text-yellow-400 my-3 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
            {t("aresaChairman")}
          </h1>
          {/* <h5 className="mt-4 font-semibold underline text-gray-200">{t("aresaChairman")}</h5> */}
        </div>

        <div className="mb-8 bg-bgOffWhite text-start min-w-[70%] p-10">
          <div
            className="prose max-w-none text-gray-800"
            dangerouslySetInnerHTML={{ __html: description?.description }}
          />

          <div className=" mt-10">
            <h5 className="font-semibold text-xl mb-4 text-gray-800">
              {t("aresaImportantLinks")}
            </h5>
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
            ) : data && data?.length > 0 ? (
              <ul className="list-none pl-0 text-gray-200 ">
                {links?.map((e, i) => (
                  <li key={i} className="mb-2 text-start">
                    <a
                      href={e.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-indigo-400 hover:text-indigo-500"
                    >
                      {/* {i + 1}. {t(`${e.name}`)} */}
                      {i + 1}. {t(`${e.subject}`)}
                      {/* {e.sub ? ` (${e.sub})` : ""} */}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center my-8">
                <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded shadow">
                  {t("noDataAvailable")}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARESAPdfs;
