"use server";

import { z } from "zod";
import { updateTag } from "next/cache";
import { guardarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

const EsquemaDaEmpresa = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "O nome da empresa é obrigatório.")
    .max(80, "O nome da empresa pode ter no máximo 80 caracteres."),
  sobre: z
    .string()
    .trim()
    .min(20, "A descrição da empresa deve ter pelo menos 20 caracteres.")
    .max(600, "A descrição da empresa pode ter no máximo 600 caracteres."),
  site: z.string().trim().url("O site da empresa deve ser uma URL válida."),
});

export async function editarEmpresa(
  slug: string,
  _estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = {
    nome: String(dados.get("nome") ?? ""),
    sobre: String(dados.get("sobre") ?? ""),
    site: String(dados.get("site") ?? ""),
  };

  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem fala por esta empresa pode editar o perfil.",
    };
  }

  const analise = EsquemaDaEmpresa.safeParse(valores);
  if (!analise.success) {
    const erros: Record<string, string> = {};
    for (const issue of analise.error.issues) {
      const campo = String(issue.path[0] ?? "");
      if (campo && !erros[campo]) {
        erros[campo] = issue.message;
      }
    }
    return {
      ok: false,
      erros,
      valores,
    };
  }

  const gravou = await guardarEmpresa(slug, analise.data);
  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  updateTag("empresas");
  updateTag("vagas");

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Perfil atualizado.",
  };
}