import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryHarGharTiranga = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["HarGharTiranga"],
    queryFn: async () => {
      // const res = await api.get("/HarGharTiranga");
      // return res.data;
      const response = await api.post(`/HarGharTiranga`, {
        eventID: "1002",
        addInfo: {},
      });
      console.log({ "res...Harghar": response.data });
      return response.data.rData.rData;
      //   return response.data;
      // if (
      //   response.data?.rStatus === 0 &&
      //   Array.isArray(response.data?.rData?.dataList)
      // ) {
      //   const mediaItems = response?.data?.rData?.dataList?.map(
      //     (item, index) => {
      //       // Determine if this is likely a video
      //       const isVideo = detectMediaType(item);

      //       console.log("checjcjc", isVideo);

      //       return {
      //         id: item.id,
      //         title: item.title || `HarGharTiranga ${index + 1}`,
      //         // Create data URL - explicitly set media type based on our detection
      //         src: `data:${isVideo ? "video/mp4" : "image/jpeg"};base64,${
      //           item?.file_data
      //         }`,
      //         // For videos, we'll either use a thumbnail if available or the same data
      //         thumbnail: `data:image/jpeg;base64,${item?.file_data}`,
      //         isVideo: isVideo,
      //         rawData: item.file_data,
      //         // Store original title to help with detection
      //         originalTitle: item.title || "",
      //       };
      //     }
      //   );

      //   console.log("Processed media items:", mediaItems);

      //   return mediaItems;
      // } else {
      //   throw new Error(
      //     response.data?.rData?.rMessage ||
      //       "Failed to fetch HarGharTiranga data"
      //   );
      // }
    },
  });
  return { data, isLoading, isError, error };
};
const detectMediaType = (item) => {
  // Check if title indicates this is a video
  const titleIndicatesVideo = item.title?.toLowerCase().includes("video");

  // Common video signatures in base64 - these are simplified and may need refinement
  const dataIndicatesVideo =
    item.file_data &&
    // These patterns at the start might indicate video files
    (item.file_data.startsWith("AAAAIG") || // MP4 signature
      item.file_data.startsWith("GkXfo") || // WebM signature
      item.file_data.startsWith("AAAAHG") || // Another MP4 variant
      item.file_data.startsWith("AAAAI") || // Another MP4 variant
      // Check file extensions in title if available
      item.title?.toLowerCase().endsWith(".mp4") ||
      item.title?.toLowerCase().endsWith(".mov") ||
      item.title?.toLowerCase().endsWith(".avi") ||
      item.title?.toLowerCase().endsWith(".webm"));

  return titleIndicatesVideo || dataIndicatesVideo;
};
