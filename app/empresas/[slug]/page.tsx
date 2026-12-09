import Link from "next/link";
import { notFound } from "next/navigation";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";
import { buscarEmpresa, listarEmpresas, listarVagas } from "@/lib/api";
import Seta from "@/components/Seta";
import { classesDoBotaoLink } from "@/components/ui/BotaoLink";
import { ENTRAR } from "@/components/ui/movimento";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateStaticParams() {
    const empresas = await listarEmpresas();
    return empresas.map((empresa) => ({ slug: empresa.slug }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const empresa = await buscarEmpresa(slug);

    if (!empresa) {
        return {
            title: "Empresa não encontrada",
            description: "A empresa que você está procurando não foi encontrada.",
        };
    }

    return {
        title: `${empresa.nome} · Leque de Vagas`,
        description: empresa.sobre,
    };
}

function siteSeguro(site: string) {
    try {
        const url = new URL(site);
        if (url.protocol !== "http:" && url.protocol !== "https:") return null;
        return { href: url.href, dominio: url.hostname.replace(/^www\./, "") };
    } catch {
        return null;
    }
}

export default async function PerfilDaEmpresa({ params }: Props) {
    const { slug } = await params;
    const [empresa, todasAsVagas] = await Promise.all([
        buscarEmpresa(slug),
        listarVagas(),
    ]);

    if (!empresa) {
        notFound();
    }

    const vagas = todasAsVagas.filter((vaga) => vaga.empresaSlug === empresa.slug);
    const aceitamIniciante = vagas.filter((vaga) => vaga.aceitaIniciante).length;
    const areas = [...new Set(vagas.map((vaga) => vaga.area))];
    const site = siteSeguro(empresa.site);

    return (
        <section className="mx-auto max-w-5xl">
            <Link href="/empresas" className="group inline-block text-sm text-suave hover:text-principal">
                <span aria-hidden="true">←</span> Voltar para as empresas
            </Link>

            <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_21rem] lg:items-start">
                <div className={`${ENTRAR} min-w-0`}>
                    <header>
                        <p className="m-0 text-sm font-bold tracking-widest text-nome uppercase">Empresa</p>
                        <h1 className="mt-1 !mb-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                            {empresa.nome}
                        </h1>
                        <p className="m-0 text-suave">
                            {vagas.length === 1 ? "1 vaga aberta" : `${vagas.length} vagas abertas`}
                            {site && (
                                <>
                                    {" · "}
                                    <a href={site.href} target="_blank" rel="noopener noreferrer">
                                        {site.dominio}
                                    </a>
                                </>
                            )}
                        </p>
                    </header>

                    <AbasDaEmpresa empresa={empresa} vagas={vagas} />
                </div>

                <aside className={`${ENTRAR} lg:sticky lg:top-24`} style={{ "--i": 2 } as React.CSSProperties}>
                    <div className="rounded-md border border-borda bg-superficie p-5">
                        <h2 className="!m-0 text-xs font-bold tracking-widest text-suave uppercase">Em resumo</h2>
                        <dl className="mt-4 grid gap-4 text-sm">
                            <div>
                                <dt className="text-suave">Vagas abertas</dt>
                                <dd className="m-0 text-xl font-bold">{vagas.length}</dd>
                            </div>
                            <div>
                                <dt className="text-suave">Aceitam quem está começando</dt>
                                <dd className="m-0 text-xl font-bold">{aceitamIniciante}</dd>
                            </div>
                            <div>
                                <dt className="text-suave">Áreas</dt>
                                <dd className="m-0 font-semibold">{areas.length > 0 ? areas.join(" · ") : "—"}</dd>
                            </div>
                        </dl>

                        {site && (
                            <a
                                href={site.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${classesDoBotaoLink("secundario")} mt-5 w-full`}
                            >
                                Visitar o site <Seta>↗</Seta>
                            </a>
                        )}
                    </div>
                </aside>
            </div>
        </section>
    );
}
