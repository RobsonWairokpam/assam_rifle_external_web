import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryPublication = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Publication"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const response = await api.post(`/PressRelease`, {
        eventID: "1002",
        addInfo: {},
      });
      return response.data?.rData?.rData ?? [];
      // console.log({ "res...": response.data });
      // if (response.data.rStatus === 0 && response.data.rData?.press) {
      //   // Process image data with new attachment structure
      //   console.log({afhskhafhksahfaskhakhfkashkfashkfhksahkfhsakhsakfhfsak:response.data});
      //   const processedData = response.data.rData.press.map((item) => {
      //     let imageData = null;

      //     // Handle new attachments array structure
      //     if (
      //       item.attachments &&
      //       Array.isArray(item.attachments) &&
      //       item.attachments.length > 0
      //     ) {
      //       // Get the first image attachment's data
      //       const imageAttachment = item.attachments.find(
      //         (att) => att.file_data && att.file_data.length > 100
      //       );

      //       if (imageAttachment) {
      //         imageData = imageAttachment.file_data;
      //       }
      //     }
      //     // Fallback to legacy attachment format
      //     else if (item.attachment) {
      //       if (
      //         typeof item.attachment === "string" &&
      //         item.attachment.length > 100
      //       ) {
      //         imageData = item.attachment;
      //       }
      //     } else if (item.Attachment) {
      //       if (
      //         typeof item.Attachment === "string" &&
      //         item.Attachment.length > 100
      //       ) {
      //         imageData = item.Attachment;
      //       }
      //     }

      //     return { ...item, imageData };
      //   });
      //   // console.log(processedData);
      //   return processedData;
      // } else {
      //   return response.data?.rData?.rMessage || "Failed to fetch awards";
      // }
    },
  });
  return { data, isLoading, isError, error };
};
