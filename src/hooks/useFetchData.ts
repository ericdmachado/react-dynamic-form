import { useEffect, useState } from "react";
import { fetchData } from "@/services";
import { useWhyRender } from "./useWhyRender";

export function useFetchData(endpoint: string) {
  const [values, setValues] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useWhyRender("useFetchData", { endpoint });

  useEffect(() => {
    fetchData(endpoint)
      .then(setValues)
      .finally(() => {
        setLoading(false);
      });
  }, [endpoint]);

  return { values, loading };
}
