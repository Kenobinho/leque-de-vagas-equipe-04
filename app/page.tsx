import Link from "next/link";
import CardDeVaga from "@/components/CardDeVaga";
import AcaoDaConta from "@/components/AcaoDaConta";
import { buscarNumeros, listarEmpresas, listarVagas } from "@/lib/api";
import Seta from "@/components/Seta";
import BotaoLink from "@/components/ui/BotaoLink";
import { ENTRAR, LISTA_ENTRADA, REVELAR } from "@/components/ui/movimento";

const PASSOS = [
  {
    titulo: "Encontre a vaga ideal",
    texto: "Navegue pelas vagas abertas e filtre por área e nível até chegar às que combinam com você.",
  },
  {
    titulo: "Conheça a empresa",
    texto: "Leia a descrição completa e a página da empresa antes de decidir onde se candidatar.",
  },
  {
    titulo: "Candidate-se e acompanhe",
    texto: "Crie a conta, envie a candidatura e veja tudo o que enviou no seu painel.",
  },
];

export default async function Home() {
  const [vagas, numeros, empresas] = await Promise.all([
    listarVagas(),
    buscarNumeros(),
    listarEmpresas(),
  ]);

  const recentes = [...vagas]
    .sort((a, b) => b.publicadaEm.localeCompare(a.publicadaEm))
    .slice(0, 3);

  const vagasPorEmpresa = new Map<string, number>();
  for (const vaga of vagas) {
    vagasPorEmpresa.set(vaga.empresaSlug, (vagasPorEmpresa.get(vaga.empresaSlug) ?? 0) + 1);
  }

  return (
    <div className="space-y-20">
      <section className="pt-4 lg:pt-10">
        <div className="max-w-3xl">
          <p className={`${ENTRAR} text-sm font-bold tracking-widest text-nome uppercase`}>
            Para quem está migrando de carreira
          </p>
          <h1
            className={`${ENTRAR} mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl`}
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Vagas de tecnologia para quem está começando
          </h1>
          <p
            className={`${ENTRAR} mt-5 max-w-prose text-lg text-suave`}
            style={{ "--i": 2 } as React.CSSProperties}
          >
            Descubra oportunidades na área de tecnologia, conheça as empresas e
            candidate-se em poucos cliques.
          </p>
          <div
            className={`${ENTRAR} mt-8 flex flex-wrap gap-3`}
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <BotaoLink href="/vagas" variante="primario">
              Explorar vagas <Seta />
            </BotaoLink>
            <AcaoDaConta />
          </div>
        </div>

        <dl
          className={`${ENTRAR} mt-12 flex flex-wrap gap-x-12 gap-y-4 border-t border-borda pt-5`}
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-suave">vagas abertas</dt>
            <dd className="m-0 text-xl font-bold">{numeros.total}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-suave">aceitam iniciante</dt>
            <dd className="m-0 text-xl font-bold">{numeros.aceitamIniciante}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-suave">empresas</dt>
            <dd className="m-0 text-xl font-bold">{empresas.length}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="text-sm text-suave">áreas</dt>
            <dd className="m-0 text-xl font-bold">{Object.keys(numeros.porArea).length}</dd>
          </div>
        </dl>
      </section>

      <section className={REVELAR}>
        <h2 className="!mt-0 text-2xl font-extrabold tracking-tight">Como funciona</h2>
        <ol className="mt-6 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="relative pt-4 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:origin-left before:bg-marca before:content-[''] motion-safe:before:animate-desenhar">
              <span className="font-mono text-sm font-bold text-nome">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{passo.titulo}</h3>
              <p className="mt-2 mb-0 text-suave">{passo.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={REVELAR}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="!my-0 text-2xl font-extrabold tracking-tight">Publicadas por último</h2>
          <Link href="/vagas" className="group font-bold">
            Ver todas as vagas <Seta />
          </Link>
        </div>
        <ul className={`${LISTA_ENTRADA} mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {recentes.map((vaga) => (
            <CardDeVaga key={vaga.id} vaga={vaga} />
          ))}
        </ul>
      </section>

      <section className={REVELAR}>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="!my-0 text-2xl font-extrabold tracking-tight">Quem está contratando</h2>
          <Link href="/empresas" className="group font-bold">
            Ver as empresas <Seta />
          </Link>
        </div>
        <ul className="mt-6 divide-y divide-borda border-y border-borda">
          {empresas.map((empresa) => {
            const n = vagasPorEmpresa.get(empresa.slug) ?? 0;
            return (
              <li key={empresa.slug}>
                <Link
                  href={`/empresas/${empresa.slug}`}
                  className="group transition-colors duration-200 hover:bg-superficie grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 px-2 py-4 no-underline sm:grid-cols-[11rem_1fr_auto]"
                >
                  <span className="font-bold text-nome">{empresa.nome}</span>
                  <span className="order-last col-span-2 truncate text-suave sm:order-none sm:col-span-1">
                    {empresa.sobre}
                  </span>
                  <span className="flex items-baseline gap-2 text-sm font-bold">
                    {n} {n === 1 ? "vaga" : "vagas"}
                    <Seta />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
