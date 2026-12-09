"use client";

import { useSession } from "next-auth/react";

export type EstadoDaConta = "carregando" | "visitante" | "logada";

export function useConta(): EstadoDaConta {
  const { status } = useSession();
  if (status === "loading") return "carregando";
  return status === "authenticated" ? "logada" : "visitante";
}
