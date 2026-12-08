import { cache } from "react";
import { auth } from "@/auth";
import { buscarPessoa } from "@/lib/api";

export const usuarioAtual = cache(async () => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;
  return buscarPessoa(id);
});

export type Quem = NonNullable<Awaited<ReturnType<typeof usuarioAtual>>>;