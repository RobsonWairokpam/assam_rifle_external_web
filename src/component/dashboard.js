import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Carousel from "./carousel";
import NewsContent from "./newsContent";
import HeroContent from "./heroContent";
import ElwinSection from "./elwinSection";
import MottoContent from "./mottoContent";
import HistoryContent from "./historyContent";
import MainContain from "./mainContain";
import ARNewsContent from "./aRNewsContent";
import UseInfoContent from "./useInfoContent";
import { useSelector } from "react-redux";
import DiscoverySection from "./discoverySection";
import DaiMurtiContent from "./daiMurtiContent";
import ConnectingARSection from "./connectingARContent";
import SlidingCards from "./slidingCardsContentA";
import SlidingCardsB from "./slidingCordsContentB";
// import DaiMurti from "./daiMurti";

const images = Array.from({ length: 28 }).map(
  // (_, i) => `/docs/img-compressed/carrosal${i + 1}-assam.jpg`
  (_, i) => `/docs/SLIDER/Slide${i + 1}.jpg`

);
const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const savedLanguage = localStorage.getItem("language");
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  console.log("Check New 02 ");
  useEffect(() => {
    i18n.changeLanguage(savedLanguage ? savedLanguage : currentLanguage);
  }, []);

  return (
    <div className="w-full relative overflow-hidden select-none bg-transparent ">
      <MainContain images={images} t={t} />
      {/* <MottoContent t={t} /> */}
      <NewsContent />
      <SlidingCards/>
      {/* <Carousel images={images} t={t} /> */}
      <ARNewsContent />
      <SlidingCardsB/>
      {/* <ConnectingARSection />
      <UseInfoContent />
      <HistoryContent />
      <HeroContent />
      <DaiMurtiContent />
      <DiscoverySection />
      <ElwinSection /> */}
    </div>
  );
};

export default Dashboard;
