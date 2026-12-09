"use server";

import { updateTag } from "next/cache";
import { buscarVaga, guardarCandidatura } from "@/lib/api";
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
  // 1. Primeira operação: valida as habilidades recebidas.
  // Ignora campos vazios, inclusive o campo de texto sem preenchimento.
  const analiseHabilidades = EsquemaDaCandidatura
    .pick({ habilidades: true })
    .safeParse({
      habilidades: dados
        .getAll("habilidades")
        .filter(
          (item): item is string =>
            typeof item === "string" && item.trim() !== "",
        ),
    });

  const valores = valoresDe(dados);

  if (!analiseHabilidades.success) {
    return {
      ok: false,
      erros: porCampo(analiseHabilidades.error),
      valores,
    };
  }

  // 2. Identifica a pessoa pela sessão.
  const quem = await usuarioAtual();

  if (!podeCandidatar(quem)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Somente pessoas candidatas podem se candidatar.",
    };
  }

  // 3. Confere se a vaga existe e está disponível.
  const vaga = await buscarVaga(vagaId);

  if (!vaga || vaga.arquivada) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Esta vaga não está disponível para candidaturas.",
    };
  }

  // 4. Valida o objeto completo com os dados da sessão.
  const analise = EsquemaDaCandidatura.safeParse({
    nome: quem.nome,
    email: quem.email,
    habilidades: analiseHabilidades.data.habilidades,
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
    };
  }

  // 5. Envia a candidatura para a API.
  const gravou = await guardarCandidatura(vagaId, {
    pessoaId: quem.id,
    nome: analise.data.nome,
    email: analise.data.email,
    habilidades: analise.data.habilidades,
  });

  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  // 6. Atualiza o cache das candidaturas.
  updateTag("candidaturas");

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Sua candidatura foi enviada com sucesso!",
  };
}