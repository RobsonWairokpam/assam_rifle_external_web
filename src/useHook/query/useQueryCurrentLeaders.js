import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryCurrentLeaders = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["CurrentLeaders"],
    queryFn: async () => {
      const formData = new FormData();

      formData.append("eventID", "1002");

      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/cureentLeaders`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // console.log({ "res...": res.data });
      return res.data.rData.rData;
    },
  });
  return { data, isLoading, isError, error };
};
