import React from "react";
import { useQueryCap } from "../useHook/query/useQueryCap";
// import { useQueryPressRelease } from "../useHook/query/useQueryPressRelease";
// import { useQueryHarGharTiranga } from "../useHook/query/useQueryHarGharTiranga";

const About = () => {
  const { data, isLoading } = useQueryCap();

  // const { data: hargrah, isLoading } = useQueryHarGharTiranga();
  console.log("hargraCAPPPPPPPP____________________", data?.rData?.cap);
  // if (isLoading) {
  //   return <div className="h-screen mt-20">Loading</div>;
  // }
  return (
    <div className="max-w-6xl mx-auto px-6 py-6 min-h-screen">
      <h1 className="py-10">About Us</h1>
      <p>
        The Indian Army is the land-based branch and the largest component of
        the Indian Armed Forces. The President of India is the Supreme Commander
        of the Indian Army, and it is commanded by the Chief of Army Staff
        (COAS), a four-star general. The Indian Army's primary mission is to
        ensure national security and defend the nation from external aggression
        and internal threats. It also plays a significant role in maintaining
        peace and security during humanitarian crises.
      </p>
      <p>
        With a rich history and traditions dating back to ancient times, the
        Indian Army continues to uphold its motto of "Service Before Self."
      </p>
      {/* {data?.rData?.cap.map((e, index) => (
        <div className="h-100%" key={index}>
          <p>{e?.data_type}</p>
          <p>{e?.subject}</p>
          <p>{e?.details}</p>
          <p>{e?.date_uploaded}</p>

          {e?.attachments?.map((i, idx) => (
            <div key={idx}>
              <p>TITTLE: {i?.file_name}</p>
              <img
                src={`data:image/jpeg;base64,${i?.file_data}`}
                alt={i?.file_name || "Attachment"}
                style={{ maxWidth: "300px", height: "auto" }} // optional styling
              />
            </div>
          ))}
        </div>
      ))} */}
    </div>
  );
};

export default About;
