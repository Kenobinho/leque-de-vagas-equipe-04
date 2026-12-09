"use server";

import { cadastrarPessoa } from "@/lib/api";
import { EsquemaDeCadastro } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const valores = valoresDe(dados);

  const analise = EsquemaDeCadastro.safeParse({
    nome: dados.get("nome"),
    email: dados.get("email"),
    senha: dados.get("senha"),
    confirmarSenha: dados.get("confirmarSenha"),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: porCampo(analise.error),
      valores,
    };
  }

  const { confirmarSenha, ...pessoa } = analise.data;

  const gravou = await cadastrarPessoa(pessoa);

  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Cadastro realizado com sucesso! Agora você pode entrar.",
  };
}