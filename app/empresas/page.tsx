import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas, listarVagas } from "@/lib/api";

export const metadata: Metadata = {
    title: "Empresas · Leque de Vagas",
};

export default async function EmpresasPage() {
    const [empresas, vagas] = await Promise.all([
        listarEmpresas(),
        listarVagas(),
    ]);

    return (
        <div>
            <h1>Empresas</h1>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {empresas.map((empresa) => {
                    const quantas = vagas.filter(
                        (vaga) => vaga.empresaSlug === empresa.slug,
                    ).length;

                    return (
                        <li
                            key={empresa.slug}
                            className="grid rounded-md border border-borda bg-superficie transition hover:-translate-y-0.5 hover:border-marca hover:shadow-lg motion-reduce:translate-none motion-reduce:scale-none motion-reduce:transition-none"
                        >
                            <Link
                                href={`/empresas/${empresa.slug}`}
                                className="flex flex-col gap-3 p-4 no-underline"
                            >
                                <span className="font-bold text-nome">{empresa.nome}</span>
                                <span className="line-clamp-3 text-sm text-suave">{empresa.sobre}</span>
                                <span className="mt-auto border-t border-borda pt-3 text-sm text-suave">
                                    {quantas === 1 ? "1 vaga aberta" : `${quantas} vagas abertas`}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}