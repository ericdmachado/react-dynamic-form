import { useWhyRender } from "@/hooks";
export function Data({ data }: { data: any }) {
  if (data === null || data === undefined) return;
  useWhyRender("Preview.Data", { data });
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>;
}

Data.displayName = "Data";
