import { notFound } from "next/navigation";
import Link from "next/link";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";
import { buscarEmpresa, listarEmpresas } from "@/lib/api";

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
            description: "A empresa que você está procurando não foi encontrada."
        };
    }

    return {
        title: `${empresa.nome} - Leque de Vagas`,
        description: empresa.sobre
    };
}
export default async function PerfilDaEmpresa({ params }: Props) {
    const { slug } = await params;
    const empresa = await buscarEmpresa(slug);

    if (!empresa) {
        notFound();
    }

    return (
        <main>
            <h1>{empresa.nome}</h1>
            <p>{empresa.sobre}</p>
            <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                <a href={empresa.site} target="_blank" rel="noreferrer">Visitar site da empresa</a>
                <Link href={`/empresas/${empresa.slug}/editar`}>Editar perfil</Link>
            </div>

            <AbasDaEmpresa sobre={empresa.sobre} />
        </main>
    );
}