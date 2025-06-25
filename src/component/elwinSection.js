import React from "react";
import { useTranslation } from "react-i18next";

const ElwinSection = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-gray-900 text-white py-16 px-6 md:px-12 flex flex-col md:flex-row gap-12">
      {/* News Block */}
      <div className=" flex flex-1 justify-center position-relative h-100 ">
        <img
          src="/docs/wcmovedimg/elwin1.jpg"
          alt={t("arInSports")}
          className="w-[50%] top-0 left-0  object-cover object-center"
        />
      </div>
      <div className="flex flex-1 flex-col align-items-center justify-center  md:pr-20">
        <h6 className=" text-yellow-400 uppercase font-bold leading-tight">
          {t("elwinTitle")}
          <br />
          {t("drVerrierElwin")} <span className="text-yellow-400">―</span>
        </h6>
        <p className=" tracking-widest mb-4 text-justify">
          {/* <span className="text-yellow-400">―</span> */}
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{t("elwinQuote")}
        </p>

        {/* Static News Items */}
      </div>
    </section>
  );
};

export default ElwinSection;
