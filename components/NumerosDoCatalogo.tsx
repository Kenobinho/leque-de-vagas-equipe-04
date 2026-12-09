import { buscarNumeros } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const numeros = await buscarNumeros();

  return (
    <p className="mt-2 flex h-6 items-center text-sm text-suave">
      <span>
        <strong className="font-semibold text-principal">
          {numeros.total}
        </strong>{" "}
        {numeros.total === 1 ? "vaga aberta" : "vagas abertas"} ·{" "}
        <strong className="font-semibold text-principal">
          {numeros.aceitamIniciante}
        </strong>{" "}
        aceitam quem está começando
      </span>
    </p>
  );
}
