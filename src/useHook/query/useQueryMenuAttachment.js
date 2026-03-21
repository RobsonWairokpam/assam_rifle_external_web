import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryMenuAttachment = (menu_name) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["MenuAttachment"],
    queryFn: async () => {
      const formData = new FormData();
      formData.append("addInfo", JSON.stringify({ menu_name: menu_name })); // Add eventID if required by your backend
      formData.append("eventID", "1005");
      const res = await api.post(`/menuAttachment`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data.rData.rData;
    },
  });
  return { data, isLoading, isError, error };
};
