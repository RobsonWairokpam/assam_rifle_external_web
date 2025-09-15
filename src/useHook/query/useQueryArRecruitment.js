import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryArRecruitments = () => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["ARRecruitments"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/recruitment`, {
        eventID: "1004",
        addInfo: {},
      });
      // console.log({ "res...": res.data });
      return res?.data?.rData?.rData ?? [];
    },
  });
  return { data, isLoading, isError,error };
};
