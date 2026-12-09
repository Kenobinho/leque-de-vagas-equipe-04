import Link from "next/link";
import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="border-t-[3px] border-b border-t-marca border-b-borda bg-superficie">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          Leque de Vagas
        </Link>

        <nav className="flex flex-wrap gap-1">
          <MenuLink href="/">Início</MenuLink>
          <MenuLink href="/vagas">Vagas</MenuLink>
          <MenuLink href="/empresas">Empresas</MenuLink>
          <MenuLink href="/painel">Painel</MenuLink>
          <MenuLink href="/entrar">Entrar</MenuLink>
        </nav>
      </div>
    </header>
  );
}