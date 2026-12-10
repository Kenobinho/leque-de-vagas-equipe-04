"use server";

import { updateTag } from "next/cache";
import { signOut } from "@/auth";
import {
  apagarCandidatura,
  apagarPessoa,
  listarCandidaturasDaPessoa,
} from "@/lib/api";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function sair() {
  await signOut({
    redirectTo: "/entrar",
  });
}


/* Apagar a conta de QUEM ESTÁ NA SESSÃO. */
export async function apagarConta(
  estadoAnterior: Estado,
): Promise<Estado> {
  const quem = await usuarioAtual();

  if (!quem) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: "Entre para apagar a sua conta.",
    };
  }

  // A API responde 409 se a pessoa publicou vagas.
  const gravou = await apagarPessoa(quem.id);

  if (!gravou.ok) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: gravou.mensagem,
    };
  }

  updateTag("candidaturas");

  // Encerra a sessão somente depois da exclusão bem-sucedida.
  await signOut({
    redirectTo: "/",
  });

  return {
    ok: true,
    erros: {},
    valores: {},
  };
}

export async function retirarCandidatura(
  candidaturaId: string,
  estadoAnterior: Estado,
): Promise<Estado> {
  const erro = (mensagem: string): Estado => ({
    ...estadoAnterior,
    ok: false,
    mensagem,
  });

  if (typeof candidaturaId !== "string" || candidaturaId.trim() === "") {
    return erro("Não foi possível identificar essa candidatura.");
  }

  const quem = await usuarioAtual();

  if (!podeCandidatar(quem)) {
    return erro("Entre com uma conta candidata para retirar a candidatura.");
  }

  // Confere se a candidatura realmente pertence à pessoa logada.
  const candidaturas = await listarCandidaturasDaPessoa(quem.id);

  const candidaturaExiste = candidaturas.some(
    (candidatura) => candidatura.id === candidaturaId,
  );

  if (!candidaturaExiste) {
    return erro("Essa candidatura não está mais no seu painel.");
  }

  const resultado = await apagarCandidatura(candidaturaId);

  if (!resultado.ok) {
    return erro(resultado.mensagem || "Não foi possível retirar a candidatura.");
  }

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {} };
}
