import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

import { ToastContainer, toast } from "react-toastify";
// import { useRouter } from "next/navigation";

export const useMutationCreateContact = () => {
  const queryClient = useQueryClient();
  const naviagte = useNavigate();
  const {
    mutate: mutationCreateCreateContact,
    isPending: isPendinfCreateCreateContact,
  } = useMutation({
    mutationKey: ["CreateContact"],

    mutationFn: async (contactData) => {
      const payload = {
        eventID: "1001",
        addInfo: {
          docket_no: contactData.docketNo,
          name: contactData.name,
          firm_address: contactData.firmAddress,
          email: contactData.email,
          contactno: contactData.contactNo,
          branch: contactData.branch,
          objective: contactData.objective,
          message: contactData.message,
        },
      };

      const res = await api.post(`/Contact`, payload);


      return res.data;
    },
    onSuccess: (data) => {
      console.log({ data: data });
      //   // router.push(`/dashboard/scheme`);
      toast.success("successfully summited");
      //   queryClient.invalidateQueries({ queryKey: ["AllUsers"] });
        naviagte("/");
    },
    onError: (error) => {
      console.log({ error: error });
      toast.error("Something went wrong");
    },
  });
  return {
    mutationCreateCreateContact,
    isPendinfCreateCreateContact,
  };
};
