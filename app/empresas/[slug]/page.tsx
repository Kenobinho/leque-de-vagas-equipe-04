import { notFound } from "next/navigation";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";
import { buscarEmpresa, listarEmpresas, listarVagas } from "@/lib/api";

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

    return (
        <main className="mx-auto max-w-3xl">
            <h1 className="text-nome">{empresa.nome}</h1>
            <AbasDaEmpresa empresa={empresa} vagas={vagas} />
        </main>
    );
}