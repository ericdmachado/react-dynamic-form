export function Data({ data }: { data: any }) {
  return <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>;
}

Data.displayName = "Data";
