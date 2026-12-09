import type { ComponentProps } from "react";

const VARIANTES = {
  primario: "bg-marca text-sobre-marca hover:shadow-lg",
  secundario: "border border-borda-campo hover:bg-superficie hover:shadow-lg",
  perigo: "border border-erro text-erro hover:bg-erro hover:text-fundo",
};

type Props = ComponentProps<"button"> & {
  variante?: keyof typeof VARIANTES;
};

export default function Botao({
  variante = "primario",
  type = "button",
  className = "",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer rounded-md px-4 py-2 font-semibold transition hover:-translate-y-px active:translate-y-0 active:scale-[.97] motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTES[variante]} ${className}`}
      {...props}
    />
  );
}