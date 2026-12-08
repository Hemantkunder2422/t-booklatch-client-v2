"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "./auth.api";
import { authKeys } from "./auth.queries";

export const useSignin = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.signIn,
    meta: { silent: true }, // the login form shows the error inline; no toast
    onSuccess: () => {
      qc.clear();
      qc.invalidateQueries({ queryKey: authKeys.me() });
    },
  });
};

export const useSignOut = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: authApi.signOut,
    onSettled: () => qc.clear(),
  });
};
