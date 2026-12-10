"use server";

import { signIn } from "@/auth";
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

  const pessoa = {
    nome: analise.data.nome,
    email: analise.data.email,
    senha: analise.data.senha,
  };

  const gravou = await cadastrarPessoa(pessoa);

  if (!gravou.ok) {
    return {
      ok: false,
      erros: gravou.erros,
      valores,
      mensagem: gravou.mensagem,
    };
  }

  await signIn("credentials", {
    email: pessoa.email,
    senha: pessoa.senha,
    redirectTo: "/painel",
  });

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Cadastro realizado com sucesso!",
  };
}