import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const HistoryContent = () => {
  const { t } = useTranslation();
  const navigate=useNavigate()
  return (
    <section className="bg-gray-900 text-white py-16 px-6 md:px-12 flex flex-col md:flex-row gap-12 border-t border-white/20">
      {/* News Block */}
      <div className="flex flex-1 flex-col align-items-center  max-h-[450px] overflow-auto text-justify  md:pl-20">
        <h6 className=" text-yellow-400  uppercase font-bold leading-tight text-2xl ">
          {t("historyTitle")}
          <span className="text-yellow-400">―</span>
        </h6>
        <br />
        <p className=" tracking-widest ">
          {/* <span className="text-yellow-400">―</span> */}
          {t("historyParagraph1")} &nbsp;
          <span className="text-yellow-400 hover:underline cursor-pointer" onClick={()=>navigate("/history")}>{t("readMore")}...</span>
        </p>

        {/* Static News Items */}
      </div>{" "}
      <div className=" flex flex-1  justify-center position-relative h-100 ">
        <img
          src="../../images/historybanner.png"
          alt={t("historyBannerAlt")}
          className="md:w-[98%] top-0 left-0  object-contain object-center"
        />
      </div>
    </section>
  );
};

export default HistoryContent;
