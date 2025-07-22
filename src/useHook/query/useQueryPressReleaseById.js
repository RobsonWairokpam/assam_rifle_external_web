import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryPressReleaseById = (content_id) => {
  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["PressReleaseById"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return res.data;
      const res = await api.post(`/PressRelease`, {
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
