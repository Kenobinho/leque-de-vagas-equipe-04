import CardDeVaga from "@/components/CardDeVaga";
import { listarVagas } from "@/lib/api";

export default async function Home() {
  const vagas = await listarVagas();

  return (
    <>
      <h1>Vagas de tecnologia para quem está começando</h1>
      <p className="text-suave">Cada anúncio diz se aceita iniciante.</p>

      <p className="text-sm text-suave">
        <strong className="text-principal">{vagas.length}</strong> vagas abertas
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vagas.map((vaga) => (
          <CardDeVaga key={vaga.id} vaga={vaga} />
        ))}
      </ul>
    </>
  );
}
