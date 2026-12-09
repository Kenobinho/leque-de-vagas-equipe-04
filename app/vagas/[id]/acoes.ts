"use server";

import { updateTag } from "next/cache";
import { guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(
  vagaId: string,
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  // 1. Identifica quem está tentando se candidatar.
  const quem = await usuarioAtual();

  if (!podeCandidatar(quem)) {
    return {
      ok: false,
      erros: {},
      valores: {},
      mensagem: "Entre como candidata para se candidatar.",
    };
  }

  // 2. Recupera os valores do formulário.
  const valores = valoresDe(dados);

  // 3. Valida a vaga e as habilidades.
  const analise = EsquemaDaCandidatura.safeParse({
    vagaId,
    habilidades: dados
      .getAll("habilidades")
      .map(String)
      .map((habilidade) => habilidade.trim())
      .filter((habilidade) => habilidade !== ""),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
    };
  }

  // 4. Monta a candidatura com os dados da sessão.
  const gravou = await guardarCandidatura(analise.data.vagaId, {
    pessoaId: quem.id,
    nome: quem.nome,
    email: quem.email,
    habilidades: analise.data.habilidades,
  });

  // 5. Trata os erros retornados pela API.
  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  // 6. Atualiza os dados armazenados em cache.
  updateTag("candidaturas");

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Candidatura enviada!",
  };
}