import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryAwards = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Awards"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const response = await api.post(`/HonoursAndAwards`, {
        eventID: "1002",
        addInfo: {},
      });
      // console.log({ "res...": response.data });
      if (
        response.data?.rStatus === 0 &&
        Array.isArray(response.data?.rData?.dataList)
      ) {
        // Process the awards data
        const awards = response.data.rData.dataList.map((item) => ({
          id: item.id,
          title: item.title || "Award Title",
          description: item.description || "Award Description",
          image: item.file_data
            ? `data:image/jpeg;base64,${item.file_data}`
            : null,
          date: item.date || new Date().toISOString(),
          type: item.data_type,
        }));

        // console.log("Processed Awards:", awards);

        return awards;
      } else {
        return response.data?.rData?.rMessage || "Failed to fetch awards";
      }
    },
  });
  return { data, isLoading, isError, error };
};
