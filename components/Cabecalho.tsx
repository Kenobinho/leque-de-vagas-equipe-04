import Link from "next/link";
import MenuLink from "./MenuLink";

export default function Cabecalho() {
  return (
    <header className="border-t-[3px] border-b border-t-marca border-b-borda bg-superficie">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          Leque de Vagas
        </Link>

        <div className="flex flex-wrap items-center gap-0.5 sm:gap-1">
        <nav className="flex flex-wrap gap-0.5 sm:gap-1">
          <MenuLink href="/">Início</MenuLink>
          <MenuLink href="/vagas">Vagas</MenuLink>
          <MenuLink href="/empresas">Empresas</MenuLink>
          <MenuLink href="/painel">Painel</MenuLink>
          <MenuLink href="/entrar">Entrar</MenuLink>
        </nav>
          <label className="grid size-9 cursor-pointer place-items-center rounded-md text-suave hover:text-principal has-focus-visible:outline-2 has-focus-visible:outline-foco">
            <input id="tema" type="checkbox" className="sr-only" aria-label="Inverter tema claro e escuro" />
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
            </svg>
          </label>
        </div>
      </div>
    </header>
  );
}