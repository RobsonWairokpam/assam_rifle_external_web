import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryArRecruitmentsById = (content_id) => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["ARRecruitmentsById"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/recruitment`, {
        eventID: "1005",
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
