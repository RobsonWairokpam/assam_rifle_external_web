import React from "react";
// import { useTranslation } from "react-i18next";

const MottoContent = ({t}) => {
  // const{t}=useTranslation()
  return (
    <section className="bg-transparent
     text-white py-16 px-6 md:px-12  flex flex-col md:flex-row gap-12">
      {/* Motto */}
      <div className="flex-1">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
           {t("MOTTO")}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          {t("Friends")}
          <br />
          of the
          {/* <span className="text-yellow-400">―</span> */}
          <br />
          {/* <span className="font-light">and</span> */}
          {/* <br /> */}
          Hill People &nbsp;
          {/* <span className="text-yellow-400">―</span> */}
        </h1>
         <span className="text-yellow-400 text-5xl">―</span>
      </div>

      {/* Mission */}
      <div className="flex-1 md:px-20 text-justify">
        <p className="text-yellow-400 uppercase tracking-widest mb-4">
          {t("MISSION")}
        </p>
        <p className="text-white text-lg font-semibold leading-relaxed">
         {t("arMission")}
        </p>
      </div>
    </section>
  );
};

export default MottoContent;
