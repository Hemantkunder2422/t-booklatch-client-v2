import {
  defaultShouldDehydrateQuery,
  environmentManager,
  isServer,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import { notify } from "../notify";

const makeQueryClient = () => {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.state.data !== undefined && !query.meta?.silent)
          notify.error(error);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _vars, _ctx, mutations) => {
        if (!mutations.meta?.silent) notify.error(error);
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: 1,
      },
      dehydrate: {
        shouldDehydrateQuery: (q) =>
          defaultShouldDehydrateQuery(q) || q.state.status === "pending",
      },
    },
  });
};

let browserClient: QueryClient | undefined;

export const getQueryClient = () => {
  if (environmentManager.isServer()) return makeQueryClient();
  return (browserClient ??= makeQueryClient());
};
