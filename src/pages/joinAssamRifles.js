import React from "react";
import { useTranslation } from "react-i18next";

const JoinAssamRifles = () => {
  const { t } = useTranslation();

  return (
    <div className="recruitment-page py-8 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header Image Section */}
        <div className="mb-6">
          <div
            className="bg-[url('/images/features-photos.jpg')] w-full h-64 bg-cover bg-center rounded shadow-sm mx-auto"
            // style={{ backgroundImage: "url('/images/features-photos.jpg')" }}
            aria-label={t("joinAssamRifles")}
          ></div>
        </div>

        {/* Recruitment Content */}
        <div className="bg-gray-700 rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold text-center text-yellow-400 mb-6 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
            {t("welcomeToRecruitmentRally")}
          </h1>

          <ul className="space-y-4 list-disc list-inside font-medium text-start">
            <li>
              <a
                href="https://www.assamrifles.gov.in/DOCS/RECRUITMENT/1215%20dt%2004%20Nov%202024.pdf"
                className="hover:underline text-indigo-400"
              >
                {t("downloadCallLetterPST")}
              </a>
            </li>
            <li>
              <a
                href="https://www.assamrifles.gov.in/DOCS/RECRUITMENT/Notification%20431%20dt%2006%20Sep%202024.pdf"
                className="hover:underline text-indigo-400"
              >
                {t("meritoriousSportsPersonsRally")}
              </a>
            </li>
            <li>
              <a
                href="https://www.assamrifles.gov.in/DOCS/RECRUITMENT/Ltr%20No.%20325%20dt%2018%20Jun%202024.pdf"
                className="hover:underline text-indigo-400"
              >
                {t("joiningInstructionsSelectedCandidates")}
              </a>
            </li>
            <li>
              <a
                href="https://www.assamrifles.gov.in/DOCS/RECRUITMENT/308%20dt%2007%20Jun%202024.pdf"
                className="hover:underline text-indigo-400"
              >
                {t("finalResultCompassionateGround")}
              </a>
            </li>
            <li>
              <a
                href="https://www.assamrifles.gov.in/DOCS/RECRUITMENT/Ltr%20No.%20274%20dt%2020%20May%202024.pdf"
                className="hover:underline text-indigo-400"
              >
                {t("joiningInstructionsConstableRifleman")}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JoinAssamRifles;
