import { listarVagas } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  const vagas = await listarVagas();
  const iniciantes = vagas.filter((vaga) => vaga.aceitaIniciante).length;

  return (
    <p className="mt-2 flex h-6 items-center text-sm text-zinc-400">
      <span>
        <strong className="font-semibold text-white">{vagas.length}</strong>{" "}
        {vagas.length === 1 ? "vaga" : "vagas"} ·{" "}
        <strong className="font-semibold text-white">{iniciantes}</strong>{" "}
        aceitam quem está começando
      </span>
    </p>
  );
}
