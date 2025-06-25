import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryARNews = () => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["ARNews"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/News`, {
        eventID: "1002",
        addInfo: { news_type: "arnews" },
      });
      // console.log({ "res...": res.data });
      return res.data;
    },
  });
  return { data, isLoading, isError,error };
};
