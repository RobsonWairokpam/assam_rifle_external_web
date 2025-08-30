import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryHarGharTiranga = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["HarGharTiranga"],
    queryFn: async () => {
      const response = await api.post(`/HarGharTiranga`, {
        eventID: "1002",
        addInfo: {},
      });

      console.log({ "res...Harghar": response.data });

      // Safely return with fallback
      return response?.data?.rData?.rData ?? [];
      // or return {} if you expect an object instead of an array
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
