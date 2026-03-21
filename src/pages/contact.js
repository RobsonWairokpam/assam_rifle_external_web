import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
import { useMutationCreateContact } from "../useHook/mutation/useMutationContact";

const Contact = () => {
  const { t } = useTranslation();
  const { isPendinfCreateCreateContact, mutationCreateCreateContact } =
    useMutationCreateContact();

  const [formData, setFormData] = useState({
    docketNo: "",
    name: "",
    firmAddress: "",
    email: "",
    contactNo: "",
    branch: "",
    objective: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.docketNo)
      newErrors.docketNo = t("validation.docketNoRequired");
    if (!formData.name) newErrors.name = t("validation.nameRequired");
    if (!formData.firmAddress)
      newErrors.firmAddress = t("validation.firmAddressRequired");
    if (!formData.email) {
      newErrors.email = t("validation.emailRequired");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t("validation.emailInvalid");
    }
    if (!formData.contactNo) {
      newErrors.contactNo = t("validation.contactNoRequired");
    } else if (!/^\d{10}$/.test(formData.contactNo)) {
      newErrors.contactNo = t("validation.contactNoInvalid");
    }
    if (!formData.branch) newErrors.branch = t("validation.branchRequired");
    if (!formData.objective)
      newErrors.objective = t("validation.objectiveRequired");
    if (!formData.message) newErrors.message = t("validation.messageRequired");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      mutationCreateCreateContact(formData);
      // dispatch(addContact(formData));
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* <div className="mb-6 h-60 bg-transparent bg-[url('/images/indian1.jpg')] bg-fill bg-center bg-no-repeat"></div> */}
      <div className="mb-6">
        <h1 className="text-2xl text-gray-100 font-bold mb-4">{t("contactAddress")}</h1>
      </div>
      <div className="bg-gray-700 shadow-md rounded">
        <div className="bg-gray-700 text-white px-4 py-2 rounded-t">
          <h4>{t("contactTitle")}</h4>
        </div>
        <div className="p-6">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[
              ["docketNo", "text"],
              ["name", "text"],
              ["firmAddress", "text"],
              ["email", "email"],
              ["contactNo", "text"],
            ].map(([field, type]) => (
              <div key={field}>
                <label className="block mb-1 text-sm text-gray-200 font-medium">
                  {t(field)}
                </label>
                <input
                  type={type}
                  name={field}
                  className={`w-full bg-gray-600 border rounded px-3 py-2 ${
                    errors[field] ? "border-red-500" : "border-gray-400"
                  }`}
                  value={formData[field]}
                  onChange={handleInputChange}
                  placeholder={t(
                    `enter${field.charAt(0).toUpperCase() + field.slice(1)}`
                  )}
                  disabled={isPendinfCreateCreateContact}
                />
                {errors[field] && (
                  <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
                )}
              </div>
            ))}

            <div>
              <label className="block mb-1 text-gray-200 text-sm font-medium">
                {t("concernedBranch")}
              </label>
              <select
                name="branch"
                className={`w-full border rounded  bg-gray-600 px-3 py-2 ${
                  errors.branch ? "border-red-500" : "border-gray-400"
                }`}
                value={formData.branch}
                onChange={handleInputChange}
                disabled={isPendinfCreateCreateContact}
              >
                <option value="">{t("selectBranch")}</option>
                {[
                  "Signals",
                  "Provision",
                  "Q Branch",
                  "A Branch",
                  "MS Branch",
                  "Ordinance",
                  "Engineers",
                  "Medical",
                  "EST",
                  "EME",
                  "PRO",
                  "Records",
                ].map((opt) => (
                  <option key={opt} value={opt} className=" bg-gray-600 text-gray-300">
                    {opt}
                  </option>
                ))}
              </select>
              {errors.branch && (
                <p className="text-red-500 text-sm mt-1">{errors.branch}</p>
              )}
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-200">
                {t("objective")}
              </label>
              <select
                name="objective"
                className={`w-full border  bg-gray-600 rounded px-3 py-2 ${
                  errors.objective ? "border-red-500" : "border-gray-400"
                }`}
                value={formData.objective}
                onChange={handleInputChange}
                disabled={isPendinfCreateCreateContact}
              >
                <option value="" className=" bg-gray-600 ">{t("selectObjective")}</option>
                {["Meeting", "Message", "Status", "Request"].map((opt) => (
                  <option key={opt} value={opt} className="text-gray-300">
                    {opt}
                  </option>
                ))}
              </select>
              {errors.objective && (
                <p className="text-red-500 text-sm mt-1">{errors.objective}</p>
              )}
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label className="block mb-1 text-sm font-medium text-gray-200">
                {t("message")}
              </label>
              <textarea
                name="message"
                rows="4"
                className={`w-full border rounded  bg-gray-600 px-3 py-2 ${
                  errors.message ? "border-red-500" : "border-gray-400"
                }`}
                value={formData.message}
                onChange={handleInputChange}
                placeholder={t("writeMessage")}
                disabled={isPendinfCreateCreateContact}
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            <div className="md:col-span-2 lg:col-span-3 text-center">
              <p className="text-sm text-gray-400 mb-2">{t("docketNote")}</p>
              <button
                type="submit"
                className="bg-gray-600 text-gray-200 px-6 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
                disabled={isPendinfCreateCreateContact}
              >
                {isPendinfCreateCreateContact ? t("submitting") : t("submit")}
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Contact;
