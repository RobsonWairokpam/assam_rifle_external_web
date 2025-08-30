import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryDirectorGenerals = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["DirectorGenerals"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const response = await api.post(`/Generals`, {
        eventID: "1002",
        addInfo: {},
      });

      // if (response.data?.rStatus === 0 && response.data?.rData?.generalsList) {
      //   // Transform API data to match our component's expected format
      //   const formattedData = response.data.rData.generalsList.map(
      //     (general) => ({
      //       id: general.id,
      //       name: general.name,
      //       title: general.title || "\u00A0", // Use non-breaking space if title is empty
      //       tenure: general.tenure,
      //       // For base64 images - determine correct content type
      //       image: general.image
      //         ? general.image.startsWith("/9j/")
      //           ? `data:image/jpeg;base64,${general.image}`
      //           : general.image.startsWith("iVBOR")
      //           ? `data:image/png;base64,${general.image}`
      //           : general.image.startsWith("/")
      //           ? general.image // File path
      //           : `data:image/jpeg;base64,${general.image}` // Default to JPEG
      //         : null,
      //     })
      //   );

      //   // console.log("DG Response Data:", response.data);

      //   // console.log("DG Formatted Data:", formattedData);

      //   return formattedData;
      return response.data.rData.rData;
      // } else {
      //   return response;
      // }
    },
  });
  return { data, isLoading, isError, error };
};
