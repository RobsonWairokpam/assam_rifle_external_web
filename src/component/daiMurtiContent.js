import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
// import { useQueryHarGharTiranga } from "../useHook/query/useQueryHarGharTiranga";

const DaiMurtiContent = () => {

  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <section className="bg-gray-900 text-white py-16 px-6 md:px-12 flex flex-col  gap-12 border-t border-white/20">
      {/* Dhai Murti */}
      <div className="flex flex-col md:flex-row gap-12 border-b  border-gray-700">
        <div className="flex flex-1 flex-col items-center justify-center pb-2">
          <p className="text-yellow-400 uppercase tracking-widest mb-4">
            <span className="text-yellow-400">―</span> {t("dhaiMurti")}
          </p>
          <img
            src="/images/AR_DhaiMurti.jpg"
            alt="daiMurt"
            className="w-full h-[300px] object-contain object-top"
          />
        </div>

        <div className="flex-1 md:px-20 ">
          <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-1 border-b  border-gray-700">
            {t("dhaiMurtiTittle")}
            <span className="text-yellow-400">―</span>
            {/* </h3> */}
          </p>

          <div className="mt-6 space-y-6 max-h-[300px] overflow-auto text-justify">
            <p className=" pb-4">
              {t("dhaiMurtiP1")}
              <br />
              <br />
              {t("dhaiMurtiP2")}&nbsp;
              <span
                className="text-yellow-400 cursor-pointer hover:underline"
                onClick={() => navigate("/dhai-moorti")}
              >
                {t("readMore")}
              </span>
            </p>
          </div>
        </div>
      </div>
      {/* National War Memorial */}
      <div className="flex flex-col md:flex-row gap-12 border-b  border-gray-700">
        <div className="flex flex-1 flex-col items-center justify-center pb-2">
          <p className="text-yellow-400 uppercase tracking-widest mb-4">
            <span className="text-yellow-400">―</span>
            {t("warMemorial")}
          </p>
          <img
            src="/images/National_War_Memorial.jpg"
            alt="war_memorial"
            className="w-full h-[300px] object-contain object-top"
          />
        </div>

        <div className="flex-1 md:px-20 ">
          <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-1 border-b  border-gray-700">
            {t("warMemorialTitlle")}
            <span className="text-yellow-400">―</span>
            {/* </h3> */}
          </p>

          <div className="mt-6 space-y-6 max-h-[300px] overflow-auto text-justify">
            <p className=" pb-4">
              {t("warMemorialP1")}&nbsp;
              <span
                className="text-yellow-400 cursor-pointer hover:underline"
                onClick={() =>
                  window.open("https://nwmm.php-staging.com/", "_blank")
                }
              >
                {t("readMore")}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* National Police Memorial */}
      <div className="flex flex-col md:flex-row gap-12 border-b  border-gray-700">
        <div className="flex flex-1 flex-col items-center justify-center pb-2">
          <p className="text-yellow-400 uppercase tracking-widest mb-4">
            <span className="text-yellow-400">―</span>
            {t("policeMemorial")}
          </p>
          <img
            src="/images/Police_memorial.jpg"
            alt="daiMurt"
            className="w-full h-[300px] object-contain object-top"
          />
        </div>

        <div className="flex-1 md:px-20 ">
          <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-1 border-b  border-gray-700">
            {t("policeMemorialTittle")}{" "}
            <span className="text-yellow-400">―</span>
            {/* </h3> */}
          </p>

          <div className="mt-6 space-y-6 max-h-[300px] overflow-auto text-justify">
            <p className=" pb-4">
              {t("policeMemorialP1")}
              <br />
              <br />
              {t("policeMemorialP2")}&nbsp;
              <span
                className="text-yellow-400 cursor-pointer hover:underline"
                onClick={() =>
                  window.open("/docs/National Police Memorial.pdf", "_blank")
                }
              >
                {t("readMore")}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Har Ghar Tiranga */}
      <div className="flex flex-col md:flex-row gap-12 border-b  border-gray-700">
        <div className="flex flex-1 flex-col items-center justify-center pb-2">
          <p className="text-yellow-400 uppercase tracking-widest mb-4">
            <span className="text-yellow-400">―</span>
            {t("harGharTiranga")}
          </p>
          <img
            src="/images/har-ghar-tiranga-1.jpg"
            alt="war_memorial"
            className="w-full h-[300px] object-contain object-top"
          />
        </div>

        <div className="flex-1 md:px-20 ">
          <p className="text-yellow-400 text-2xl uppercase tracking-widest mb-1 border-b  border-gray-700">
            {t("harGharTirangaTittle")}
            <span className="text-yellow-400">―</span>
            {/* </h3> */}
          </p>

          <div className="mt-6 space-y-6 max-h-[300px] overflow-auto text-justify">
            <p className=" pb-4">
              {t("harGharTirangaP1")}
              <br />
              <br />
              {t("harGharTirangaP2")}&nbsp;
              <span
                className="text-yellow-400 cursor-pointer hover:underline"
                onClick={() =>
                  window.open("/docs/Har Ghar Tiranga/hgt.pdf", "_blank")
                }
              >
                {t("readMore")}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DaiMurtiContent;
