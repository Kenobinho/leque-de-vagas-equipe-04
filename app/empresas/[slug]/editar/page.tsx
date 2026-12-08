import { notFound } from "next/navigation";
import Link from "next/link";
import { buscarEmpresa } from "@/lib/api";
import FormularioEdicao from "./FormularioEdicao";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function EditarEmpresa({ params }: Props) {
    const { slug } = await params;
    const empresa = await buscarEmpresa(slug);

    if (!empresa) {
        notFound();
    }

    return (
        <main>
            <Link href={`/empresas/${empresa.slug}`}>← Voltar ao perfil</Link>
            <FormularioEdicao empresa={empresa} />
        </main>
    );
}