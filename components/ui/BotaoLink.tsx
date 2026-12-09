import Link from "next/link";
import type { ComponentProps } from "react";

const BASE =
  "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5 font-semibold no-underline transition-[box-shadow,background-color,border-color] duration-200 hover:shadow-[0_10px_24px_-14px_color-mix(in_srgb,var(--color-principal)_70%,transparent)]";

const VARIANTES = {
  primario: "bg-marca text-sobre-marca",
  secundario: "border border-borda-campo bg-transparent text-principal hover:bg-superficie",
};

export type VarianteDoBotaoLink = keyof typeof VARIANTES;

export function classesDoBotaoLink(variante: VarianteDoBotaoLink = "primario") {
  return `${BASE} ${VARIANTES[variante]}`;
}

export default function BotaoLink({
  variante = "primario",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variante?: VarianteDoBotaoLink }) {
  return <Link className={`${classesDoBotaoLink(variante)} ${className}`.trim()} {...props} />;
}
