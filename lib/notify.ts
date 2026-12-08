import { toast } from "@/components/ui/toast";
import type { ApiError } from "@/types/api";

type Options = { description?: string; timeout?: number };

const describe = (err: unknown): { title?: string; description?: string } => {
  const e = err as Partial<ApiError>;
  switch (true) {
    case e.status == null:
      return {
        title: "Can't reach Booklatch",
        description: "Check your internet connection and try again.",
      };

    case e.status === 400:
    case e.status === 422:
      return {
        title: "Please check the form",
        description: e.messages?.join(" ") || e.message,
      };

    case e.status === 403:
      return { title: "You don't have access", description: e?.message };

    case e.status === 404:
      return { title: "Not found", description: e.message };

    case e.status === 409:
      return { title: "Already exists", description: e.message };
    case e.status === 429:
      return {
        title: "Too many request",
        description: "Please wait a moment and try again.",
      };
    case e.status! >= 500:
      return {
        title: "Something went wrong",
        description: "It's on our side. Please try again.",
      };
    default:
      return {
        title: e.message ?? "Something went wrong",
      };
  }
};

export const notify = {
  success: (title: string, o?: Options) =>
    toast.add({ type: "success", title, ...o }),
  info: (title: string, o?: Options) =>
    toast.add({ type: "info", title, ...o }),
  warning: (title: string, o?: Options) =>
    toast.add({ type: "warning", title, ...o }),
  error: (err: unknown, o?: Options) => {
    if ((err as ApiError)?.status === 401) return;
    return toast.add({
      type: "error",
      ...describe(err),
      ...o,
      timeout: o?.timeout ?? 6000,
    });
  },
  promise: toast.promise,
};
