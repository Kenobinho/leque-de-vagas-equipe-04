"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { EsquemaDoLogin } from "@/lib/esquemas";
import type { Estado } from "@/lib/tipos";

export async function entrar(
  estadoAnterior: Estado,
  dados: FormData,
): Promise<Estado> {
  const email = dados.get("email");

  const valores = {
    email: typeof email === "string" ? email : "",
  };

  const analise = EsquemaDoLogin.safeParse({
    email: dados.get("email"),
    senha: dados.get("senha"),
  });

  if (!analise.success) {
    return {
      ok: false,
      erros: {
        email: analise.error.issues.find(
          (erro) => erro.path[0] === "email",
        )?.message ?? "",
        senha: analise.error.issues.find(
          (erro) => erro.path[0] === "senha",
        )?.message ?? "",
      },
      valores,
    };
  }

  try {
    await signIn("credentials", {
      email: analise.data.email,
      senha: analise.data.senha,
      redirectTo: "/painel",
    });
  } catch (erro) {
    if (erro instanceof AuthError) {
      return {
        ok: false,
        erros: {},
        valores,
        mensagem:
          erro.type === "CredentialsSignin"
            ? "E-mail ou senha incorretos."
            : "Não foi possível realizar o login. Tente novamente.",
      };
    }

    throw erro;
  }

  return {
    ok: true,
    erros: {},
    valores: {},
    mensagem: "Login realizado com sucesso!",
  };
}