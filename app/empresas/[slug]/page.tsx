import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import FormularioEdicao from "./editar/FormularioEdicao";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function EditarEmpresa({ params }: Props) {
    const { slug } = await params;
    const [quem, empresa] = await Promise.all([
        usuarioAtual(),
        buscarEmpresa(slug),
    ]);

    if (!quem) {
        redirect("/entrar");
    }

    if (!empresa) {
        notFound();
    }

    if (!podeEditarEmpresa(quem, slug)) {
        return (
            <main className="mx-auto max-w-3xl px-4 py-8">
                <h1>Acesso negado</h1>
                <p className="text-erro">
                    Só quem fala pela {empresa.nome} edita este perfil.
                </p>
                <Link href={`/empresas/${empresa.slug}`}>Voltar ao perfil</Link>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-3xl px-4 py-8">
            <Link href="/painel" className="text-sm text-suave">
                ← Voltar ao painel
            </Link>
            <h1>Editar perfil de {empresa.nome}</h1>
            <FormularioEdicao empresa={empresa} />
        </main>
    );
}