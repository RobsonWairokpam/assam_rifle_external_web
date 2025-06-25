import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryFeatureVideo = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["FeatureVideo"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return ures.data;
      const response = await api.post(`/FeaturedVideos`, {
        eventID: "1002",
        addInfo: {},
      });

      if (
        response.data?.rStatus === 0 &&
        Array.isArray(response.data?.rData?.dataList)
      ) {
        // console.log("Raw Data List:", response.data.rData.dataList);

        const videos = response.data.rData.dataList
          .map((item, index) => {
            const mimeType = determineMediaType(item);
            const isVideo = mimeType.startsWith("video/");

            const hasValidData =
              !!item.file_data && typeof item.file_data === "string";

            if (!hasValidData) {
              console.warn(
                `Item ${index} (${
                  item.title || "Untitled"
                }) has invalid or missing file_data`
              );
            }

            let validBase64 = true;
            if (hasValidData) {
              try {
                validBase64 = /^[A-Za-z0-9+/=]+$/.test(item.file_data);
                if (!validBase64) {
                  console.warn(
                    `Item ${index} (${
                      item.title || "Untitled"
                    }) has invalid base64 characters`
                  );
                }
              } catch (e) {
                console.error(`Error validating base64 for item ${index}:`, e);
                validBase64 = false;
              }
            }

            const videoObj = {
              id: item.id,
              title: item.title || `Featured Video ${index + 1}`,
              src:
                hasValidData && validBase64
                  ? `data:${mimeType};base64,${item.file_data}`
                  : "",
              poster: "/images/video-thumbnail-placeholder.jpg",
              mimeType: mimeType,
              isVideo: isVideo,
              hasValidData: hasValidData && validBase64,
              dataSize: hasValidData ? item.file_data.length : 0,
            };

            return videoObj;
          })
          .filter((video) => video.hasValidData);

        console.log("Transformed Videos:", videos);

        if (videos.length === 0 && response.data.rData.dataList.length > 0) {
          console.warn("All videos were filtered out due to invalid data");
        }
        return videos;
      } else {
        console.error("API returned unexpected format:", response.data);
        throw new Error(
          response.data?.rData?.rMessage || "Failed to fetch featured videos"
        );
      }
    },
  });
  return { data, isLoading, isError, error };
};
const determineMediaType = (item) => {
  const videoExtensions = [".mp4", ".mov", ".webm", ".avi", ".mkv", ".flv"];

  if (item.title) {
    const lowercaseTitle = item.title.toLowerCase();
    for (const ext of videoExtensions) {
      if (lowercaseTitle.includes(ext)) {
        switch (ext) {
          case ".mp4":
            return "video/mp4";
          case ".webm":
            return "video/webm";
          case ".mov":
            return "video/quicktime";
          case ".avi":
            return "video/x-msvideo";
          case ".mkv":
            return "video/x-matroska";
          case ".flv":
            return "video/x-flv";
          default:
            return "video/mp4";
        }
      }
    }

    if (lowercaseTitle.includes("video")) {
      return "video/mp4";
    }
  }
  if (item.file_data) {
    if (
      item.file_data.startsWith("AAAAHG") ||
      item.file_data.startsWith("AAAAI") ||
      item.file_data.startsWith("AAAAGG")
    ) {
      return "video/mp4";
    }

    if (item.file_data.startsWith("GkXf")) {
      return "video/webm";
    }
  }

  return "video/mp4";
};
