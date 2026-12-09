"use client";

import { signOut } from "next-auth/react";
import MenuLink from "./MenuLink";
import { useConta } from "./useConta";

const CLASSE_BASE =
  "shrink-0 rounded-md px-3 py-2.5 text-sm font-semibold text-suave transition-colors hover:text-principal";

export default function MenuDaConta() {
  const conta = useConta();

  if (conta === "carregando") {
    return <span aria-hidden="true" className={`${CLASSE_BASE} invisible`}>Entrar</span>;
  }

  if (conta === "visitante") {
    return <MenuLink href="/entrar">Entrar</MenuLink>;
  }

  return (
    <>
      <MenuLink href="/painel">Painel</MenuLink>
      <button
        type="button"
        onClick={() => signOut({ redirectTo: "/entrar" })}
        className={`${CLASSE_BASE} cursor-pointer`}
      >
        Sair
      </button>
    </>
  );
}
