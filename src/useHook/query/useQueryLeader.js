import { useQuery } from "@tanstack/react-query";
import api from "../../utils/axios";
// import axios from "axios";

export const useQueryLeader = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Leader"],
    queryFn: async () => {
      //   const res = await api.get("/news");
      //   return ures.data;
      const response = await api.post(`/Leaders`, {
        eventID: "1002",
        addInfo: {},
      });
      const leaderListObj = response.data.rData.rData;
      const formattedLeaders = [];

      // Process each category and its leaders
      Object.keys(leaderListObj).forEach((ALBUM_NAME) => {
        if (Array.isArray(leaderListObj[ALBUM_NAME])) {
          leaderListObj[ALBUM_NAME].forEach((leader) => {
            formattedLeaders.push({
              categoryId: leader.ALBUM_ID,
              photo_id: leader.PHOTO_ID,
              category: ALBUM_NAME,
              name: leader.NAME,
              title: leader.TITLE,
              image: leader.THUMBNAIL_PATH,
              sector: leader.SECTOR,
              // dateUploaded: new Date().toISOString().split('T')[0]
            });
          });
        }
      });

      return formattedLeaders;
    },
  });
  return { data, isLoading, isError, error };
};
