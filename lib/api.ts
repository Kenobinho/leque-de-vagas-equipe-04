import type { Candidatura, CandidaturaComVaga, Empresa, Numero, Pessoa, Vaga, VagaNova } from "@/lib/tipos";

const API =
  "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04";

// Revalidação de 60 segundos para as vagas (Frente 4 · Aula 04):
// Vagas abrem e encerram ao longo do dia, então não podem ficar horas desatualizadas,
// mas também não exigem consulta em tempo real a cada acesso. Com 60s evitamos
// sobrecarregar a fonte externa e garantimos atualização em até 1 minuto no pior caso.

/* ─── LER ───────────────────────────────────────────────────────────────── */
async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json();
}

/* ─── GRAVAR ────────────────────────────────────────────────────────────── */
export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function gravar<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown,
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) {
    throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  }
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const lido = await resposta.json();
  if (resposta.ok) return { ok: true, dado: lido };
  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro,
  };
}

/* ─── FRENTE 1 · VAGAS ──────────────────────────────────────────────────── */

export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas", "vagas")) ?? [];
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

/** Quem dá o id, a data e o nome da empresa é a API: por isso ela devolve a vaga criada. */
export async function guardarVaga(vaga: VagaNova, autorId: string) {
  return gravar<Vaga>("POST", "/vagas", { ...vaga, autorId });
}

/** (aula 10) O PUT manda a vaga inteira: o que a API guarda é o que o formulário mostrou. */
export async function trocarVaga(id: string, vaga: VagaNova) {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

/** (aula 10) Responde 204, sem corpo. As candidaturas da vaga, quem apaga junto é a API. */
export async function apagarVaga(id: string) {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

/** (frente 4) PATCH, e não PUT: só um campo muda, e a vaga continua inteira na API. */
export async function arquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

/** (aula 10 · frente 1) O caminho de volta: o mesmo PATCH, com false. */
export async function desarquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: false });
}

/** (aula 10 · frente 1) As arquivadas de UMA pessoa. Sem o filtro, a API só manda as abertas. */
export async function listarArquivadasDoAutor(autorId: string): Promise<Vaga[]> {
  return (
    (await ler<Vaga[]>(
      `/vagas?autor=${encodeURIComponent(autorId)}&arquivada=true`,
      "vagas",
    )) ?? []
  );
}

/* ─── FRENTE 2 · EMPRESAS (leituras) ────────────────────────────────────── */

export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

export async function guardarEmpresa(slug: string, empresa: Omit<Empresa, "slug">) {
  return gravar<Empresa>("PUT", `/empresas/${encodeURIComponent(slug)}`, empresa);
}

export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}`, "vagas")) ?? [];
}

/* ─── FRENTE 3 · CANDIDATURAS ───────────────── */

export async function guardarCandidatura(
  vagaId: string,
  candidatura: Omit<Candidatura, "id" | "vagaId" | "enviadaEm">,
) {
  return gravar<Candidatura>(
    "POST",
    `/vagas/${encodeURIComponent(vagaId)}/candidaturas`,
    candidatura,
  );
}

export async function listarCandidaturasDaPessoa(
  pessoaId: string,
): Promise<CandidaturaComVaga[]> {
  return (
    (await ler<CandidaturaComVaga[]>(
      `/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`,
      "candidaturas",
    )) ?? []
  );
}

export async function apagarCandidatura(id: string) {
  return gravar<null>(
    "DELETE",
    `/candidaturas/${encodeURIComponent(id)}`,
  );
}

/** Apagar a conta. As candidaturas vão junto; quem publicou vaga recebe 409. */
export async function apagarPessoa(id: string) {
  return gravar<null>("DELETE", `/pessoas/${encodeURIComponent(id)}`);
}

/* ─── FRENTE 4 · NÚMEROS ────────────────────────────────────────────────── */

/** A API conta e devolve apenas os totais: nenhuma vaga atravessa a rede para virar contagem. */
export async function buscarNumeros(): Promise<Numero> {
  const numeros = await ler<Numero>("/numeros", "vagas");
  if (!numeros) throw new Error("GET /numeros respondeu 404");
  return numeros;
}

/* ─── O LOGIN ───────────────────────────────────────────────────────────── */

export async function conferirLogin(
  email: string,
  senha: string,
): Promise<Pessoa | null> {
  const gravou = await gravar<Pessoa>("POST", "/sessoes", { email, senha });
  return gravou.ok ? gravou.dado : null;
}

export async function cadastrarPessoa(
  pessoa: {
    nome: string;
    email: string;
    senha: string;
  },
) {
  return gravar<Pessoa>("POST", "/pessoas", pessoa);
}

/** Sem cache: o papel de alguém pode mudar, e o painel precisa saber no próximo clique. */
export async function buscarPessoa(id: string): Promise<Pessoa | null> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  return resposta.json();
}