import { useEffect } from "react";
import { useMutationAddVisitorTrack } from "../useHook/mutation/useMutationVisitTrack";
import { useQueryVisitTrack } from "../useHook/query/useQueryVisitTrack";

const VisitorTracker = () => {
  const { mutationAddVisitorTrack } = useMutationAddVisitorTrack();
  const { data } = useQueryVisitTrack();
  const totalVisitor = data?.rData?.rData[0]?.VISIT_COUNT;

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const res = await fetch("https://api.ipify.org?format=json");
        const data = await res.json();
        if (data?.ip && totalVisitor) {
          const newData = { ip: data?.ip, totalVisitor: totalVisitor };
          mutationAddVisitorTrack(newData);
        }
      } catch (err) {
        console.error("Failed to fetch IP:", err);
      }
    };

    fetchIP();
  }, [mutationAddVisitorTrack, totalVisitor]);

  return null;
};

export default VisitorTracker;
