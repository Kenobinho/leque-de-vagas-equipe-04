import Link from "next/link";
import MenuLink from "./MenuLink";
import MenuDaConta from "./MenuDaConta";
import { SOMBRA_AO_ROLAR } from "@/components/ui/movimento";

export default function Cabecalho() {
  return (
    <header className={`${SOMBRA_AO_ROLAR} sticky -top-[3.25rem] z-30 border-t-[3px] border-b border-t-marca border-b-borda bg-superficie md:top-0`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 md:flex-nowrap md:gap-3">
        <Link href="/" className="flex h-12 items-center text-lg font-extrabold tracking-tight">
          Leque de Vagas
        </Link>

        <label className="group order-2 -mr-2.5 grid size-9 cursor-pointer place-items-center rounded-md text-suave hover:text-principal has-focus-visible:outline-2 has-focus-visible:outline-foco md:order-3">
          <input id="tema" type="checkbox" className="sr-only" aria-label="Inverter tema claro e escuro" />
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="transition-transform duration-500 ease-out group-has-checked:rotate-180 motion-reduce:transition-none">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
          </svg>
        </label>

        <nav
          aria-label="Principal"
          className="order-3 -mx-4 flex basis-[calc(100%+2rem)] justify-between gap-0.5 overflow-x-auto border-t border-borda px-1 [scrollbar-width:none] md:order-2 md:mx-0 md:ml-auto md:basis-auto md:justify-start md:border-t-0 md:px-0"
        >
          <MenuLink href="/">Início</MenuLink>
          <MenuLink href="/vagas">Vagas</MenuLink>
          <MenuLink href="/empresas">Empresas</MenuLink>
          <MenuDaConta />
        </nav>
      </div>
    </header>
  );
}
