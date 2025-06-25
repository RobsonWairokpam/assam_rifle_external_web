import React from "react";
import { useQueryAwards } from "../useHook/query/useQueryAwards";

const HonoursAndAwards2 = () => {
  // const { data, error, isLoading, isError } = useQueryAwards();

  // console.log("Awards Data:", data);
  return (
    <div className="py-8  min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Image Section */}
        <div className="text-center mb-8">
          <div
            className="w-full max-w-4xl h-64 mx-auto bg-[url('/images/they-did-us-proud.jpg')] bg-center bg-no-repeat bg-contain rounded shadow-sm"
            aria-label="They Did Us Proud"
          ></div>
          <h1 className="mt-6 text-3xl font-semibold text-gray-300">
            Honors & Awards
          </h1>
        </div>

        {/* Content Card Section */}
        <div className="bg-gray-400 rounded shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Latest Awards
          </h3>
          {/* Future content goes here */}
        </div>
      </div>
    </div>
  );
};

export default HonoursAndAwards2;
