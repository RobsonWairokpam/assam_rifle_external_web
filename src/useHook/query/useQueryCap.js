import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryCap = () => {
  const { data, isLoading, isError ,error} = useQuery({
    queryKey: ["Cap"],
    queryFn: async () => {
      const res = await api.post(`/CAP`, {
        eventID: "1002",
        addInfo: {},
      });
      return res.data;
    },
  });
  return { data, isLoading, isError ,error };
};
