import React from "react";
import { useTranslation } from "react-i18next";

const organizationSections = [
  {
    id: "roles",
    title: "roleAndFunctions",
    content: "roleAndFunctionsContent",
  },
  {
    id: "structure",
    title: "organisationStructure",
    isMainHeading: true,
    subsections: [],
  },
  {
    id: "hq-dgar",
    title: "hqDgar",
    content: "hqDgarContent",
  },
  {
    id: "hq-igar",
    title: "hqIgar",
    content: "hqIgarContent",
  },
  {
    id: "sector-hq",
    title: "sectorHq",
    content: "sectorHqContent",
  },
  {
    id: "mgar",
    title: "mgar",
    content: "mgarContent",
  },
  {
    id: "workshop",
    title: "workshop",
    content: "workshopContent",
  },
];

const OrganisationalStructure = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 ">
      <div
        // className="bg-[url('../../images/marchingbanner.png')] h-[480px] bg-black bg-cover bg-center bg-no-repeat rounded-lg shadow-md mb-8"

        className="bg-bottom bg-[url('../../images/organisationStructure.png')] h-[480px] bg-black bg-cover  bg-no-repeat rounded-lg shadow-md mb-8"
        // style={{ backgroundImage: "url('../../images/marchingbanner.png')" }}
        aria-label="Assam Rifles marching banner"
      ></div>

      <div className="py-4 bg-gray-700 px-2 md:pt-10">
        <h1 className="text-3xl font-bold text-yellow-400 mb-6 relative after:content-[''] after:absolute after:bottom-[-0.5rem] after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
          {t("assamRifles")}
        </h1>

        {organizationSections.map((section) => (
          <section key={section.id} className="mb-4">
            {section.isMainHeading ? (
              <h1 className="text-3xl font-bold text-yellow-400 mb-6 relative after:content-[''] after:absolute after:bottom-[-0.5rem] after:left-1/2 after:-translate-x-1/2 after:w-[100px] after:h-[3px] after:bg-[#3b5998]">
                {t(section.title)}
              </h1>
            ) : (
              <div className="border-b border-gray-800 p-4">
                <h2 className="text-2xl font-semibold text-emerald-400 mb-4">
                  {t(section.title)}
                </h2>
                <p className="text-base md:text-lg leading-relaxed text-gray-100 mb-6">
                  {t(section.content)}
                </p>
                {/* <hr className="border-t border-gray-800 my-10" /> */}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};

export default OrganisationalStructure;
