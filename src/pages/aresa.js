import React from "react";
import { useTranslation } from "react-i18next";

const ARESA = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto  w-full py-6">
      <div className="mb-8  min-w-[90%] md:min-w-[70%]  p-5 md:p-10 ">
        {/* <div
        className="h-[400px] bg-black bg-[url('/images/features-photos.jpg')] bg-cover bg-center bg-no-repeat rounded-md mb-6 shadow-lg overflow-hidden"
        aria-label={t("aresaTitle")}
      ></div> */}

        <div className="flex flex-col items-center mb-10">
          <img
            src="/images/dgar24.jpg"
            alt="Chairman"
            className="h-auto w-full max-w-[150px] bg-white/90 p-1 shadow-md rounded"
          />
          <h1 className="text-3xl font-bold text-center text-yellow-400 my-3 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
            {t("aresaChairman")}
          </h1>
          {/* <h5 className="mt-4 font-semibold underline text-gray-200">{t("aresaChairman")}</h5> */}
        </div>

        <div className="mb-8 bg-gray-700  p-10 ">
          <p className="text-[1.1rem] leading-7 text-gray-200 text-justify my-6">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {t("aresaIntro")}
          </p>

          <h5 className="font-semibold mb-4 text-gray-200">
            {t("aresaObjectives")}
          </h5>
          <ul className="pl-6 mb-6 list-disc text-gray-200 text-start  md:ml-10">
            <li className="mb-2">{t("aresaObjective1")}</li>
            <li className="mb-2">{t("aresaObjective2")}</li>
            <li className="mb-2">{t("aresaObjective3")}</li>
            <li className="mb-2">{t("aresaObjective4")}</li>
            <li className="mb-2">{t("aresaObjective5")}</li>
            <li className="mb-2">{t("aresaObjective6")}</li>
          </ul>

          <p className="text-[1.1rem] leading-7 text-gray-200 text-center  md:ml-10 mb-6">
            {t("aresaGrievance")}{" "}
            <a
              href="mailto:aresa.warb-dgar@gov.in"
              className="text-blue-600 underline"
            >
              aresa.warb-dgar@gov.in
            </a>
          </p>

          <h5 className="text-2xl font-semibold mb-4 text-emerald-400">
            {t("aresaGrantsTitle")}
          </h5>
          <table className="w-full text-sm mb-8 border border-gray-400">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-3 py-2 border border-gray-300 text-center font-semibold text-gray-700">
                  {t("aresaGrantsType")}
                </th>
                <th className="px-3 py-2 border border-gray-300 text-left font-semibold text-gray-700">
                  {t("aresaGrantsAmount")}
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["aresaGrantsNaturalCalamities", "Rs. 12,000/-"],
                ["aresaGrantsFuneral", "Rs. 12,000/-"],
                ["aresaGrantsMarriage", "Rs. 30,000/-"],
                ["aresaGrantsMedical", "Rs. 90,000/-"],
                ["aresaGrantsSchool", "Rs. 10,000/-"],
                ["aresaGrantsHigher", "Rs. 20,000/-"],
                ["aresaGrantsOldAge", "Rs. 35,000/-"],
              ].map(([type, amount], idx) => (
                // <tr key={idx} className={idx % 2 ? "bg-gray-200" : "bg-gray-300"}>
                <tr key={idx}>
                  <td className="px-3 py-2 border border-gray-300 text-gray-200">
                    {t(type)}
                  </td>
                  <td className="px-3 py-2 border border-gray-300 text-gray-200">
                    {amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <address className="not-italic leading-7 text-gray-200 mb-10">
            <b className="text-2xl text-emerald-400">
              {t("aresaContactTitle")}
            </b>
            <br />
            {t("aresaContactAddress")}
            <br />
            <b className="text-gray-200">{t("aresaContactPhone")}</b>{" "}
            03642537035 | <b>{t("aresaContactWhatsApp")}</b> 8259999667
            <br />
            <b className="text-gray-200">{t("aresaContactEmail")}</b>
            <a
              href="mailto:aresa.warb-dgar@gov.in"
              className="text-blue-600 underline"
            >
              aresa.warb-dgar@gov.in
            </a>
          </address>

          <div className="my-8">
            <h5 className=" text-yellow-400 text-center font-bold underline mb-6">
              {t("aresaDocumentsTitle")}
            </h5>
            <div className="mb-6 md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsNaturalCalamities")}
              </b>
              <p className="text-sm text-gray-200 leading-6 text-start whitespace-pre-line">
                (a) Application form duly signed by the pensioner. <br />
                (b) Loss/Damage certificate from the civil administration.{" "}
                <br />
                (c) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>
            <div className="mb-6 text-gray-700 md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsFuneral")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Name of claimant (Widow/Son/Daughter) should be endorsed in
                the discharge certificate/PPO of the pensioner. <br />
                (b) Application form duly signed by the Gram Pradhan/Panchayat.{" "}
                <br />
                (c) Death certificate duly attested. <br />
                (d) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>{" "}
            <div className="mb-6   md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsMarriage")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Name of claimant (widow) and name of daughter should be
                endorsed in the discharge certificate. <br />
                (b) Application form duly signed by the Gram Pradhan/Panchayat.{" "}
                <br />
                (c) Death certificate of pensioner. <br />
                (d) Marriage/relationship certificate from competent authority.{" "}
                <br />
                (e) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>{" "}
            <div className="mb-6   md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsMedical")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Name of wife (for the claim in respect of wife) should be
                endorsed in the discharge certificate/PPO of the pensioner.{" "}
                <br />
                (b) Application form duly signed by the treating doctor. <br />
                (c) Doctor's prescription, cash memo/bill duly signed by the
                treating doctor. <br />
                (d) Admit/discharge slip from the concerned hospital. <br />
                (e) Essentiality certificate. <br />
                (f) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>{" "}
            <div className="mb-6   md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsEducation")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Name of the concerned child should be endorsed in the
                discharge certificate/PPO of the pensioner. <br />
                (b) Application form duly signed by the School/College
                authority. <br />
                (c) Fee receipt from the concerned School/College. <br />
                (d) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>{" "}
            <div className="mb-6   md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsOldAge")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Application form duly signed by the pensioner. <br />
                (b) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>{" "}
            <div className="mb-6   md:ml-10">
              <b className="underline text-emerald-400 block mb-2">
                {t("aresaDocumentsAttendant")}
              </b>
              <p className="text-sm text-gray-200 leading-6 whitespace-pre-line text-start">
                (a) Application form duly signed by the pensioner. <br />
                (b) Medical document regarding 100% disability. <br />
                (c) Photocopy of discharge certificate and PPO along with a
                photocopy of passbook (Preferably SBI).
              </p>
            </div>
          </div>

          <div className="mt-8 md:ml-10">
            <h5 className="font-semibold text-xl mb-4 text-yellow-400">
              {t("aresaImportantLinks")}
            </h5>
            <ul className="list-none pl-0 text-gray-200 ">
              {impLinks.map((e, i) => (
                <li key={i} className="mb-2 text-start">
                  <a
                    href={e.path}
                    className="hover:underline text-indigo-300 hover:text-indigo-500"
                  >
                    {i + 1}, {t(`${e.title}`)}
                    {e.sub ? ` (${e.sub})` : ""}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARESA;

const impLinks = [
  {
    path: "/docs/ARESA/ARESA -Appln Forms.pdf",
    title: "aresaFormsForClaiming",
  },
  {
    path: "/docs/ARESA/ASDLRS.pdf",
    title: "aresaCanteenServices",
  },
  {
    path: "/docs/ARESA/PMSS 22.pdf",
    title: "aresaPMScholarship",
  },
  {
    path: "/docs/ARESA/ARESA Pamphlets.pdf",
    title: "aresaPamphlets",
  },
  {
    path: "/docs/ARESA/Photographs of AR ESM Rallies  SEP 27 2019.pdf",
    title: "aresaRallyPhotos",
  },
  {
    path: "/docs/ARESA/REVISED ARESA SOP - 2016 (FINAL).pdf",
    title: "aresaRevisedSOP",
  },
  {
    path: "/docs/ARESA/ Progress report of grievances recorded during AR ESM Rally Kakching.pdf",
    title: "aresaGrievanceProgress",
    sub: " KAKCHING",
  },
  {
    path: "/docs/ARESA/AR ESM Rally held at  Kohima on 22 May 2018.pdf",
    title: "aresaGrievanceProgress",
    sub: " KOHIMA",
  },
  {
    path: "/docs/ARESA/Settled Grievances of pensioners recorded during the AR ESM Rally held at Nepal.pdf",
    title: "aresaGrievanceSettled",
  },
  {
    path: "/docs/ARESA/Pending Grievances of pensioners recorded during AR ESM Rally held at Nepal.pdf",
    title: "aresaGrievancePending",
  },
  {
    path: "/docs/ARESA/AR ESM Rally held at Churachandpur.pdf",
    title: "aresaGrievanceProgress",
    sub: " CHURACHANDPUR",
  },
  {
    path: "/docs/ARESA/AR ESM Rally held at Mahendragarh Haryana.pdf",
    title: "aresaGrievanceProgress",
    sub: " MAHENDRAGARH, HARYANA",
  },
  {
    path: "/docs/ARESA/Application Form for Ex-Servicemen Identity Card.pdf",
    title: "aresaIdentityCard",
  },
  {
    path: "/docs/ARESA/Application Form for Widow Identity Card.pdf",
    title: "aresaWidowCard",
  },
  {
    path: "/docs/ARESA/Application Form for Dependent Identity Card.pdf",
    title: "aresaDependentCard",
  },
  {
    path: "/docs/ARESA/vacancy of wards serving pers of uttarakhand.pdf",
    title: "aresaVacancy",
  },
  {
    path: "/docs/ARESA/Details of Grant Paid to ARESM-NOK (2).pdf",
    title: "aresaGrantDetails",
  },
  {
    path: "/docs/ARESA/Implementation of ECHS facilities.pdf",
    title: "aresaECHS",
  },
  {
    path: "/docs/ARESA/Advertisement Regarding Hiring of Retired Offrs and JCOs.pdf",
    title: "aresaUIDAI",
  },
  {
    path: "/docs/ARESA/Aid to AR.pdf",
    title: "aresaGrantsAid",
  },
  {
    path: "/docs/ARESA/Welfare Expenses Aug 2023.pdf",
    title: "aresaWelfareExpenses",
  },
];
