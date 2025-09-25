import { baseApi } from "../../lib/baseApi";

type Todo = { id: number; title: string };

export const pingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTodo: build.query<Todo, number>({
      query: (id) => `/todos/${id}`,
    }),
  }),
  overrideExisting: false,
});

export const { useGetTodoQuery } = pingApi;