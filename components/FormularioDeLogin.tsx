"use client";

import Link from "next/link";
import { useActionState } from "react";

import { entrar } from "@/app/entrar/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeLogin() {
  const [estado, formAction] = useActionState(
    entrar,
    ESTADO_INICIAL,
  );

  return (
    <form action={formAction}>
      <h2>Acesse sua conta</h2>

      <div>
        <label htmlFor="email">E-mail</label>

        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={estado.valores.email ?? ""}
        />

        {estado.erros.email && (
          <p role="alert">{estado.erros.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="senha">Senha</label>

        <input
          id="senha"
          name="senha"
          type="password"
          required
          autoComplete="current-password"
        />

        {estado.erros.senha && (
          <p role="alert">{estado.erros.senha}</p>
        )}
      </div>

      {estado.mensagem && (
        <p role="alert">{estado.mensagem}</p>
      )}

      <BotaoDeEnviar enviando="Entrando...">
        Entrar
      </BotaoDeEnviar>

      <p>
        Ainda não possui uma conta?{" "}
        <Link href="/cadastro">Cadastre-se</Link>.
      </p>
    </form>
  );
}
