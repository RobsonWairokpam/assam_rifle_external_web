import React from "react";
import { useTranslation } from "react-i18next";

const ARWWA = () => {
  const { t, i18n } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto  w-full py-6">
      <div className="mb-8  min-w-[90%] md:min-w-[70%]  p-5 md:p-10 ">
        <div
          className="h-[400px] bg-[url('/images/ARWWA.jpg')] bg-cover bg-center bg-no-repeat rounded-lg shadow-lg mb-6"
          aria-label={t("Arwwa.arwwaBannerAlt")}
        />

        <h1 className="font-bold text-3xl text-center text-yellow-400 mb-8 relative after:content-[''] after:absolute after:bottom-[-0.5rem] after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
          {t("Arwwa.arwwaTitle")}
        </h1>

        <div className="rounded-lg p-8 shadow-md bg-gray-700">
          <div className="text-center font-bold mb-6 leading-relaxed text-emerald-400">
            {t("Arwwa.arwwaPresidentContent")}
          </div>

          <div className="text-center font-bold mb-8">
            <img
              src="/images/President_ARWWA.jpg"
              alt={t("Arwwa.arwwaPresidentTitle")}
              className="h-[120px] w-[110px] mx-auto rounded shadow-md bg-white p-0.5"
            />
            <span className="block mt-4 font-bold leading-relaxed text-gray-200">
              ({t("Arwwa.arwwaPresidentTitle")})
            </span>
          </div>

          <div className="text-center font-bold mb-6 leading-relaxed text-yellow-400">
            {t("Arwwa.arwwaPresidentMessage")}
          </div>

          {[
            "arwwaIntro",
            "arwwaObjective1",
            "arwwaObjective2",
            "arwwaObjective3",
            "arwwaObjective4",
            "arwwaObjective5",
          ].map((key) => (
            <p
              key={key}
              className="text-base text-justify  mb-6 leading-relaxed text-gray-200"
            >
              {t(`Arwwa.${key}`)}
            </p>
          ))}

          {["arwwaActivity1", "arwwaActivity2", "arwwaActivity3"].map((key) => (
            <div
              key={key}
              className="font-bold my-6 leading-relaxed text-emerald-400"
            >
              {t(`Arwwa.${key}`)}
            </div>
          ))}

          <br />

          <ul className="list-none pl-0 mt-8 space-y-3">
            {[
              ["ABOUTArwwa.pdf", "arwwaTitle"],
              ["3. ARWWA LOGO .pdf", "arwwaLogo"],
              ["4. Certificate for Registration.pdf", "arwwaRegistration"],
              ["5. ARWWA ACTIVITIES.pdf", "arwwaActivities"],
              ["6. Former President Arwwa.pdf", "arwwaFormerPresident"],
              ["ARWWA AWARD2019.pdf", "arwwaAward"],
              ["MSG ARWWA PRES.pdf", "arwwaRegionalPresident"],
              ["12.Publications.pdf", "arwwaSiroi"],
              ["Siroy  April 19 .pdf", "arwwaSiroi"],
              ["Contact Us Arwwa.pdf", "arwwaContact"],
              ["ARWWA SOP.pdf", "arwwaSOP"],
              ["ARBF.pdf", "arwwaARBF"],
              ["arwa.pdf", "arwwaPhotos"],
              ["Siroi 2020.pdf", "arwwaSiroi"],
              ["ar.pdf", "arwwaBrigAdm"],
              [
                "INAUGURATION OF MARRIED ACCN BUILDINGS.pdf",
                "arwwaMarriedAccn",
              ],
              ["Sarva Dharm Sthal.pdf", "arwwaSarvaDharm"],
              ["Mahil Barrack.pdf", "arwwaMahilaBarrack"],
              ["Vis IGAR (S) by President Arwwa.pdf", "arwwaVisitIGAR"],
            ].map(([file, labelKey], idx) => (
              <li key={file}>
                <a
                  href={`/docs/arwwa/${file}`}
                  className="text-indigo-400 hover:underline hover:text-indigo-500"
                >
                  {idx + 1}. {t(`Arwwa.${labelKey}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ARWWA;
