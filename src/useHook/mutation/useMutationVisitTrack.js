import { useMutation } from "@tanstack/react-query";

import api from "../../utils/axios";
// import { useRouter } from "next/navigation";

export const useMutationAddVisitorTrack = () => {
  const isTrack = localStorage.getItem("isTrack");
 
  
  const {
    mutate: mutationAddVisitorTrack,
    isPending: isPendinfAddVisitorTrack,
  } = useMutation({
    mutationKey: ["AddVisitorTrack"],

    mutationFn: async (data) => {
      if (isTrack) {
        return;
      }

      const addTotal = Number(data?.totalVisitor) + 1;

      const payload = {
        eventID: "1001",
        addInfo: {
          ip_address: data.ip,
          event: "page visit",
          visit_count: `${addTotal}`,
        },
      };
      const res = await api.post(`/VisitCount`, payload);

     
      return res.data;
    },
    onSuccess: () => {
      if (isTrack === null) {
        localStorage.setItem("isTrack", true);
      }
    },
  });
  return {
    mutationAddVisitorTrack,
    isPendinfAddVisitorTrack,
  };
};
