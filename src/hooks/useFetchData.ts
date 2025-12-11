import { useEffect, useState } from "react";
import { fetchData } from "@/services";

export function useFetchData(endpoint: string) {
  const [values, setValues] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchData(endpoint)
      .then(setValues)
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { values, loading };
}
