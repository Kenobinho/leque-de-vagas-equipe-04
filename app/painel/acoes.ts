"use server";

import { updateTag } from "next/cache";
import { signOut } from "@/auth";
import {
  apagarCandidatura,
  listarCandidaturasDaPessoa,
} from "@/lib/api";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function sair() {
  await signOut({
    redirectTo: "/entrar",
  });
}

export async function retirarCandidatura(dados: FormData) {
  const candidaturaId = dados.get("candidaturaId");

  if (typeof candidaturaId !== "string" || candidaturaId.trim() === "") {
    return;
  }

  const quem = await usuarioAtual();

  if (!podeCandidatar(quem)) {
    return;
  }

  // Confere se a candidatura realmente pertence à pessoa logada.
  const candidaturas = await listarCandidaturasDaPessoa(quem.id);

  const candidaturaExiste = candidaturas.some(
    (candidatura) => candidatura.id === candidaturaId,
  );

  if (!candidaturaExiste) {
    return;
  }

  const resultado = await apagarCandidatura(candidaturaId);

  if (!resultado.ok) {
    throw new Error("Não foi possível retirar a candidatura.");
  }

  updateTag("candidaturas");
}