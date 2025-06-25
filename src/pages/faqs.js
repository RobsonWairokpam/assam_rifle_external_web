import React from "react";
import { useTranslation } from "react-i18next";

const FAQs = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl w-11/12 mx-auto py-6">
      {/* Hero Banner */}
      <div
        className="bg-[url('/images/faqs01.jpg')] bg-black rounded-lg shadow-md h-100 md:h-72 mb-8 bg-center bg-no-repeat bg-cover"
        // style={{ backgroundImage: "url('/images/faq.jpg')" }}
        aria-label={t("faqs.bannerAriaLabel")}
      ></div>

      {/* Content Section */}
      <div className="bg-gray-700 rounded-lg p-6 md:p-10 shadow-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6 relative pb-2 border-b-4 border-blue-800 w-fit">
          {t("faqs.title")}
        </h1>

        <table className="w-full border-collapse">
          <tbody className="text-gray-200 ">
            {/* Q1 */}
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold text-emerald-400 text-start w-20">Q.1</td>
              <td className="py-3  text-emerald-400  text-start ">{t("faqs.questions.lteTenders")}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-gray-200 text-start ">Ans.</td>
              <td className="py-3  text-gray-200 text-start ">{t("faqs.answers.lteTenders")}</td>
            </tr>

            {/* Q2 */}
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-emerald-400 text-start">Q.2</td>
              <td className="py-3  text-emerald-400 text-start ">{t("faqs.questions.marketSurvey")}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-gray-200 text-start">Ans.</td>
              <td className="py-3  text-gray-200 text-start ">{t("faqs.answers.marketSurvey")}</td>
            </tr>

            {/* Q3 - List Answer */}
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-emerald-400 text-start">Q.3</td>
              <td className="py-3  text-emerald-400 text-start ">{t("faqs.questions.tenderDocuments")}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-gray-200 text-start">Ans.</td>
              <td className="py-3  text-gray-200 text-start ">
                <ol className="list-[lower-alpha] list-inside space-y-1">
                  {t("faqs.answers.tenderDocuments", {
                    returnObjects: true,
                  }).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              </td>
            </tr>

            {/* Q4 */}
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-emerald-400 text-start">Q.4</td>
              <td className="py-3  text-emerald-400 text-start ">{t("faqs.questions.quotationLimit")}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 pr-4 font-semibold  text-gray-200 text-start">Ans.</td>
              <td className="py-3  text-gray-200 text-start ">{t("faqs.answers.quotationLimit")}</td>
            </tr>

            {/* Q5 */}
            <tr>
              <td className="py-3 pr-4 font-semibold  text-emerald-400 text-start">Q.5</td>
              <td className="py-3  text-emerald-400 text-start ">{t("faqs.questions.lteNecessary")}</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-semibold  text-gray-200 text-start">Ans.</td>
              <td className="py-3  text-gray-200 text-start ">{t("faqs.answers.lteNecessary")}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FAQs;
