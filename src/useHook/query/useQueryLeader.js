import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryLeader = () => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["Leader"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return ures.data;
      const response = await api.post(`/Leaders`, {
        eventID: "1002",
        addInfo: {},
      });

      if (response.data?.rStatus === 0 && response.data?.rData?.leaderList) {
        const leaderList = response.data.rData.leaderList;

        // Convert API response object format to the expected array format
        const formattedData = Object.keys(leaderList)
          .map((category) => ({
            category,
            commanders: leaderList[category].map((leader) => ({
              id: leader.id,
              name: leader.name,
              title: leader.title,
              image: leader.image
                ? `data:image/jpeg;base64,${leader.image}`
                : null,
            })),
          }))
          .filter((category) => category.commanders.length > 0);

        return formattedData;
      } else {
        throw new Error(
          response.data?.rData?.rMessage || "Failed to fetch leaders data"
        );
      }
    },
  });
  return { data, isLoading, isError,error };
};
