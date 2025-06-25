import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";
// import { useRouter } from "next/navigation";

export const useMutationGetNews = () => {
//   const queryClient = useQueryClient();
//   const naviagte = useNavigate();
  const { mutate: mutationGetNews, isPending: isPendingGetNews ,isError} = useMutation({
    mutationKey: ["GetNews"],

    mutationFn: async () => {
      const res = await api.post(`/News`, {
        eventID: "1002",
        addInfo: { news_type: "arnews" },
      });
      console.log({ "res...": res.data });
      return res.data;
    },
    onSuccess: (data) => {
      console.log({ data: data });
      // router.push(`/dashboard/scheme`);
    //   queryClient.invalidateQueries({ queryKey: ["AllUsers"] });
    //   naviagte("/finance");
    },
  });
  return {
    mutationGetNews,
    isPendingGetNews,
  };
};
