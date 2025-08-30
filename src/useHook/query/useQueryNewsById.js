import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryNewsById = (content_id) => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["NewsById"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/News`, {
        eventID: "1006",
        addInfo: {
          content_id: content_id
        },
      });
      // console.log({ "res...": res.data });
      return res.data;
    },
  });
  return { data, isLoading, isError,error };
};
