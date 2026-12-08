import "@tanstack/react-query";

import type { ApiError } from "@/types/api";

declare module "@tanstack/react-query" {
  interface Register {
    // Every query/mutation error is our ApiError (lib/http.ts rejects with toApiError)
    defaultError: ApiError;
    // silent: skip the global error toast (e.g. forms that show the error inline)
    queryMeta: { silent?: boolean };
    mutationMeta: { silent?: boolean };
  }
}
