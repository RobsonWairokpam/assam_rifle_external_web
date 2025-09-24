import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryFeaturePhoto = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["FeaturePhoto"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return ures.data;
      const response = await api.post(`/FeaturedPhotos`, {
        eventID: "1002",
        addInfo: {},
      });

      // if (
      //   response.data?.rStatus === 0 &&
      //   Array.isArray(response.data?.rData?.dataList)
      // ) {
      //   // Process the photos data
      //   const photos = response.data.rData.dataList.map((item) => ({
      //     id: item.id,
      //     src: `data:image/jpeg;base64,${item.file_data}`,
      //     alt: `Featured Photo ${item.id}`,
      //     type: item.data_type,
      //   }));

      //   return photos;
      // } else {
      //   throw new Error(
      //     response.data?.rData?.rMessage || "Failed to fetch featured photos"
      //   );
      // }
      return response.data.rData.rData ?? [];
    },
  });
  return { data, isLoading, isError, error };
};
