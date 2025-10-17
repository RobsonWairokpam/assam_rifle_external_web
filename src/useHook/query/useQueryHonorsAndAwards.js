import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";


export const useQueryHonorsAndAwards = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["HonorsAndAwards"],
    queryFn: async () => {
      const formData = new FormData();

      formData.append("eventID", "1002");

      const response = await api.post(`/honorsAwards`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log({ "res...Harghar": response.data });

      // Safely return with fallback
      return response?.data?.rData?.rData ?? [];
      // or return {} if you expect an object instead of an array
    },
  });

  return { data, isLoading, isError, error };
};
