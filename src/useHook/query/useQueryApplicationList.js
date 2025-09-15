import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";


export const useQueryApplicationList = () => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["ApplicationLists"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/app`, {
        eventID: "1005",
        addInfo: { },
      });
      // console.log({ "res...": res.data });
      return res.data;
    },
  });
  return { data, isLoading, isError,error };
};
