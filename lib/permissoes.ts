export type Quem = {
id: string;
nome: string;
email: string;
papel: string;
empresaSlug?: string | null;
};

export function podeEditarEmpresa(quem: Quem | null, slug: string): boolean {
    return quem?.papel === "admin" && quem.empresaSlug === slug;
}