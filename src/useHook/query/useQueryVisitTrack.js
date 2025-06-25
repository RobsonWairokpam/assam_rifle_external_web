import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryVisitTrack = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["VisitTrack"],
    queryFn: async () => {
      const res = await api.post(`/VisitCount`, {
        eventID: "1002",
        addInfo: {},
      });
      return res.data;
    },
  });
  return { data, isLoading, isError, error };
};
