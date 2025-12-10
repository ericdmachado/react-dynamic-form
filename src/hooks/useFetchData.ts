import { useEffect, useState } from "react";
import { fetchData } from "@/services";

export function useFetchData(endpoint: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchData(endpoint)
      .then(setData)
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { data, loading };
}
