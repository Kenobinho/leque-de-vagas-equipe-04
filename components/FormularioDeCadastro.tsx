"use client";

import Link from "next/link";
import { useActionState } from "react";

import { cadastrar } from "@/app/cadastro/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeCadastro() {
  const [estado, formAction] = useActionState(
    cadastrar,
    ESTADO_INICIAL,
  );

  if (estado.ok) {
    return (
      <section>
        <h2>Cadastro realizado!</h2>

        <p>{estado.mensagem}</p>

        <Link href="/entrar">
          Fazer login
        </Link>
      </section>
    );
  }

  return (
    <form action={formAction}>
      <h2>Crie sua conta</h2>

      <div>
        <label htmlFor="nome">Nome completo</label>

        <input
          id="nome"
          name="nome"
          type="text"
          required
          minLength={3}
          maxLength={80}
          defaultValue={estado.valores.nome ?? ""}
          autoComplete="name"
        />

        {estado.erros.nome && (
          <p role="alert">{estado.erros.nome}</p>
        )}
      </div>

      <div>
        <label htmlFor="email">E-mail</label>

        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={estado.valores.email ?? ""}
          autoComplete="email"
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
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
        />

        {estado.erros.senha && (
          <p role="alert">{estado.erros.senha}</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmarSenha">
          Confirmar senha
        </label>

        <input
          id="confirmarSenha"
          name="confirmarSenha"
          type="password"
          required
          autoComplete="new-password"
        />

        {estado.erros.confirmarSenha && (
          <p role="alert">{estado.erros.confirmarSenha}</p>
        )}
      </div>

      {estado.mensagem && (
        <p role="alert">{estado.mensagem}</p>
      )}

      <BotaoDeEnviar enviando="Cadastrando...">
        Criar conta
      </BotaoDeEnviar>

      <p>
        Já possui uma conta?{" "}
        <Link href="/entrar">Faça login</Link>.
      </p>
    </form>
  );
}