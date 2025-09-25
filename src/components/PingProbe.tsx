import { useGetTodoQuery } from "../features/ping/pingApi.ts";

export function PingProbe() {
  const { data, isLoading, error } = useGetTodoQuery(1);
  return (
    <pre>
      {isLoading ? "loading..." : error ? "error" : JSON.stringify(data, null, 2)}
    </pre>
  );
}
