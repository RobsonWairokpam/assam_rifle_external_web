import React from "react";
import { useTranslation } from "react-i18next";

const PublicCooperation = () => {
  const { t } = useTranslation();

  return (
    <div className="py-8  min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="mb-6">
          <div
            className="bg-[url('/images/features-photos.jpg')] w-full h-64 bg-cover bg-center rounded shadow-sm mx-auto"
            // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
            aria-label={t("publicCooperation")}
          ></div>
        </div>

        {/* Card */}
        <div className="bg-gray-700 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-center text-yellow-400 my-3 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
            {t("publicCooperation")}
          </h1>

          {/* Links */}
          <div className="space-y-4">
            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/photographs%20of%20%20Med%20camp.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfMedCamp")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/photographs%20of%20%20Awareness%20drive.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfAwarenessDrive")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/photographs%20of%20NIT.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfNationalInteractiveTour")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/photographs%20of%20Promotion%20of%20Sports.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfPromotionOfSports")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/COVID%2019.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfCovid19Activities")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/TREE%20PLANTATION.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfTreePlantation")}
            </a>

            <a
              href="https://www.assamrifles.gov.in/english/DOCS/NEWS/Yoga%20photos.pdf"
              className="flex items-center text-indigo-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-image mr-2"></i>
              {t("photographsOfInternationalDayOfYoga")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicCooperation;
