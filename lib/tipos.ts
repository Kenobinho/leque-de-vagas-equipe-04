export type Vaga = {
    id: string;
    titulo: string;
    empresa: string;
    empresaSlug: string;
    local: string;
    descricao: string;
    area: string;
    senioridade: "Júnior" | "Pleno" | "Sênior" | "Estágio";
    aceitaIniciante: boolean;
    modalidade: "CLT" | "PJ" | "Estágio" | "Freelancer";
    beneficios: string[];
    faixaSalarial: string;
    urgencia: boolean;
}

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Candidatura = {
  id: string;
};

export type Estado = {
  ok: boolean;
  erros: Record <string, string>;
  valores: Record <string, string>;
  mensagem?: string;
};

export const ESTADO_INICIAL: Estado = {
  ok: false,
  erros: {},
  valores: {},
};