import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryNews = () => {
  const { data, isLoading, isError ,error} = useQuery({
    queryKey: ["News"],
    queryFn: async () => {
      const res = await api.post(`/News`, {
        eventID: "1002",
        addInfo: { news_type: "whatsnew" },
      });
      return res.data.rData.newsList;
    },
  });
  return { data, isLoading, isError ,error };
};
