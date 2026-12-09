import {
  defaultShouldDehydrateQuery,
  environmentManager,
  hashKey,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import { authKeys } from "@/features/auth/api/auth.queries";
import type { ApiError } from "@/types/api";
import { notify } from "../notify";

const ACCESS_HASH = hashKey(authKeys.access());

const makeQueryClient = () => {
  // A 403 usually means the user's role or plan changed since we loaded it:
  // refetch access so the sidebar and route guard catch up.
  const refreshAccessOn403 = (error: ApiError) => {
    if (error.status === 403)
      client.invalidateQueries({ queryKey: authKeys.access() });
  };

  const client: QueryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        // skip the access query itself, or a 403 there would refetch forever
        if (query.queryHash !== ACCESS_HASH) refreshAccessOn403(error);
        if (query.state.data !== undefined && !query.meta?.silent)
          notify.error(error);
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _vars, _ctx, mutations) => {
        refreshAccessOn403(error);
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
  return client;
};

let browserClient: QueryClient | undefined;

export const getQueryClient = () => {
  if (environmentManager.isServer()) return makeQueryClient();
  return (browserClient ??= makeQueryClient());
};
