import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SiteMap = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-screen-xl mx-auto py-4 bg-gray-700 min-w-[75%] my-3">
      {/* Hero Banner */}
      {/* <div
        className="h-64 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/press-releases.jpg)" }}
      ></div> */}

      {/* Content Wrapper */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-100 mb-10 border-b pb-4">
          {t("siteMap")}
        </h1>

        {/* Section: A. Home */}
        {/* <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-200 mb-2">
            A. {t("home")}
          </h2>
          <ul className="ml-6 list-disc space-y-2 ">
            <p className="text-blue-100">
              <Link to="/" className="hover:underline text-blue-400">
                {t("home")}
              </Link>
            </p>
          </ul>
        </div> */}

        {/* Section: B. Topics */}
        <div>
          {/* <h2 className="text-2xl font-semibold text-gray-200 mb-4">
            B. {t("topics")}
          </h2> */}

          <div className="space-y-8">
            {/* Subsection */}
            {[
              {
                title: t("About Us"),
                links: [
                  { path: "/director-generals", label: "Director Generals" },
                  { path: "/commanders", label: "Leaders" },
                  { path: "/role-ar", label: "Role of Assam Rifles" },
                  {
                    path: "/docs/HEROES.pdf",
                    label: "Martyr's Gallery",
                    external: true,
                  },
                ],
              },
              {
                title: t("organizations"),
                links: [
                  { path: "/argis", label: t("argis") },
                  { path: "/aresa", label: t("aresa") },
                  { path: "/arwwa", label: t("arwwa") },
                  { path: "/warb", label: t("warb") },
                  {
                    path: "/organisational-structure",
                    label: "Organisational Structure",
                  },
                ],
              },

              {
                title: t("publications"),
                links: [
                  {
                    path: "/jankariPdfViewer",
                    label: "Jankari",
                    external: true,
                  },
                  {
                    path: "/docs/Siroi 2024.pdf",
                    label: "siroi",
                    external: true,
                  },
                  {
                    path: "/ar_regulation",
                    label: "ARRegulation",
                    external: true,
                  },
                ],
              },

              {
                title: t("Veteran Cell"),
                links: [
                  {
                    path: "/docs/ayushman caf/CGHS-EMPANELED-HCOs-FOR-CONVERGENCE-SCHEME.pdf",
                    label: "List of Emplaned Hospitals",
                    external: true,
                  },
                  {
                    path: "/docs/ayushman caf/User-Manual-for-Reimbursement-Module.pdf",
                    label: "Re-inbursement user manual",
                    external: true,
                  },
                  { path: "/faqs-ayushman", label: "FAQS" },
                  {
                    label: "aresa",
                    path: "/aresa",
                  },
                ],
              },
              {
                title: t("rti"),
                links: [{ path: "/rti-information", label: t("rtiInfo") }],
              },
              // {
              //   title: t("arwes"),
              //   links: [
              //     {
              //       external:
              //         "https://assamrifles.gov.in/english/arwesenglish/",
              //       label: t("arwes"),
              //     },
              //   ],
              // },
              {
                title: t("karmyogiBharat"),
                links: [
                  {
                    external: "https://igotkarmyogi.gov.in/#/",
                    label: t("karmyogiBharat"),
                  },
                ],
              },
            ].map((section, i) => (
              <div key={i}>
                <h3 className="text-lg font-medium text-gray-200 mb-2">
                  {i + 1}. {section.title}
                </h3>
                <ul className="ml-6 list-disc space-y-2 text-blue-500">
                  {section.links.map((link, idx) =>
                    link.external ? (
                      <p key={idx}>
                        <a
                          href={link.external}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {link.label}
                        </a>
                      </p>
                    ) : (
                      <p key={idx}>
                        <Link to={link.path} className="hover:underline">
                          {link.label}
                        </Link>
                      </p>
                    )
                  )}
                </ul>
              </div>
            ))}

            {/* Subsection: Links */}
            <div>
              <h3 className="text-lg font-medium text-gray-200 mb-2">
                {t("links")}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 ml-6">
                {[
                  {
                    title: t("defenceServices"),
                    items: [
                      ["http://www.indianarmy.gov.in/", t("indianArmy")],
                      [
                        "http://www.indianairforce.nic.in/",
                        t("indianAirforce"),
                      ],
                      ["http://www.indiannavy.nic.in/", t("indianNavy")],
                    ],
                  },
                  {
                    title: t("paramilitaryForces"),
                    items: [
                      ["http://www.bsf.gov.in/", t("bsf")],
                      ["http://www.crpf.nic.in/", t("crpf")],
                      ["http://itbpolice.nic.in/", t("itbp")],
                      ["http://www.ssb.nic.in/", t("ssb")],
                      ["http://www.cisf.gov.in/", t("cisf")],
                      ["http://nsg.gov.in/", t("nsg")],
                    ],
                  },
                  {
                    title: t("others"),
                    items: [
                      ["https://www.mygov.in/", t("mygov")],
                      ["http://www.nic.in/", t("nic")],
                    ],
                  },
                ].map((group, idx) => (
                  <div key={idx}>
                    <h4 className="text-md font-semibold text-gray-200 mb-1">
                      {group.title}
                    </h4>
                    <ul className="list-disc ml-4 space-y-1 text-blue-500">
                      {group.items.map(([url, label], i2) => (
                        <p key={i2}>
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {label}
                          </a>
                        </p>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteMap;
