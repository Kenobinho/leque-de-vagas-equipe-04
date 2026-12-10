import Link from "next/link";
import { redirect } from "next/navigation";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { apagar } from "@/app/vagas/[id]/editar/acoes";

import {
  buscarEmpresa,
  listarCandidaturasDaPessoa,
  listarVagasDoAutor,
  listarArquivadasDoAutor,
} from "@/lib/api";

import {
  podeCandidatar,
  podePublicar,
} from "@/lib/permissoes";

import { usuarioAtual } from "@/lib/sessao";
import { apagarConta, retirarCandidatura } from "./acoes";
import type { Vaga } from "@/lib/tipos";
import Seta from "@/components/Seta";
import BotaoLink from "@/components/ui/BotaoLink";
import { ENTRAR, LISTA_ENTRADA } from "@/components/ui/movimento";

const ACAO =
  "inline-flex items-center rounded-md px-2.5 py-1.5 text-sm font-semibold text-suave no-underline transition-colors hover:bg-fundo hover:text-principal";
const TITULO_DE_SECAO = "!mt-0 text-xl font-extrabold tracking-tight";

function data(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR");
}

function Cabecalho({ rotulo, nome, subtitulo }: { rotulo: string; nome: string; subtitulo: React.ReactNode }) {
  return (
    <header className={ENTRAR}>
      <p className="m-0 text-sm font-bold tracking-widest text-nome uppercase">{rotulo}</p>
      <h1 className="mt-1 !mb-2 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
        Olá, {nome.split(" ")[0]}
      </h1>
      <p className="m-0 text-suave">{subtitulo}</p>
    </header>
  );
}

function LinhaDeVaga({ vaga, acoes }: { vaga: Vaga; acoes: React.ReactNode }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
      <div className="min-w-0">
        <Link href={`/vagas/${vaga.id}`} className="font-bold text-principal no-underline hover:underline">
          {vaga.titulo}
        </Link>
        <p className="m-0 mt-0.5 text-sm text-suave">
          {vaga.area} · {vaga.senioridade} · {vaga.local} · publicada em {data(vaga.publicadaEm)}
        </p>
      </div>
      <div className="-mx-2.5 flex flex-wrap items-center gap-1 sm:mx-0 sm:ml-auto">{acoes}</div>
    </li>
  );
}

function VazioComAcao({ titulo, texto, href, rotulo }: { titulo: string; texto: string; href: string; rotulo: string }) {
  return (
    <div className="mt-4 rounded-md border border-dashed border-borda-campo p-8 text-center">
      <p className="m-0 font-bold">{titulo}</p>
      <p className="mt-1 mb-4 text-sm text-suave">{texto}</p>
      <BotaoLink href={href} variante="secundario">
        {rotulo}
      </BotaoLink>
    </div>
  );
}

function SecaoApagarConta({
  texto = "A conta será excluída e suas candidaturas serão apagadas junto. Essa ação não pode ser desfeita.",
  pergunta = "Apagar a sua conta? As suas candidaturas vão junto.",
}: {
  texto?: string;
  pergunta?: string;
}) {
  return (
    <div className="mt-10 border-t border-borda pt-6">
      <h2 className={TITULO_DE_SECAO}>
        Apagar a conta
      </h2>

      <p className="mt-2 text-sm text-suave">{texto}</p>

      <div className="mt-4">
        <BotaoDeApagar
          acao={apagarConta}
          pergunta={pergunta}
          enviando="Apagando…"
          variante="perigo"
        >
          Apagar a minha conta
        </BotaoDeApagar>
      </div>
    </div>
  );
}

export default async function PainelPage() {
  const quem = await usuarioAtual();

  // Se não estiver autenticado, vai para a página de login.
  if (!quem) {
    redirect("/entrar");
  }

  // ─── PAINEL DA PESSOA CANDIDATA ─────────────────

  if (podeCandidatar(quem)) {
    const candidaturas = await listarCandidaturasDaPessoa(quem.id);

    return (
      <section className="mx-auto max-w-5xl">
        <Cabecalho
          rotulo="Meu painel"
          nome={quem.nome}
          subtitulo="Acompanhe as vagas em que você se candidatou."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_21rem] lg:items-start">
          <div className={`${ENTRAR} min-w-0`} style={{ "--i": 1 } as React.CSSProperties}>
            <h2 className={TITULO_DE_SECAO}>
              Minhas candidaturas <span className="font-semibold text-suave">({candidaturas.length})</span>
            </h2>

            {candidaturas.length === 0 ? (
              <VazioComAcao
                titulo="Você ainda não se candidatou a nenhuma vaga"
                texto="Quando enviar uma candidatura, ela aparece aqui."
                href="/vagas"
                rotulo="Ver as vagas"
              />
            ) : (
              <ul className={`${LISTA_ENTRADA} mt-4 divide-y divide-borda border-y border-borda p-0`}>
                {candidaturas.map((candidatura) => {
                  const vaga = candidatura.vaga;

                  return (
                    <li
                      key={candidatura.id}
                      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4"
                    >
                      <div className="min-w-0">
                        {vaga ? (
                          <>
                            <Link
                              href={`/vagas/${vaga.id}`}
                              className="font-bold text-principal no-underline hover:underline"
                            >
                              {vaga.titulo}
                            </Link>

                            <p className="m-0 mt-0.5 text-sm text-suave">
                              <span className="font-semibold text-nome">
                                {vaga.empresa}
                              </span>{" "}
                              · enviada em {data(candidatura.enviadaEm)}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="m-0 font-bold text-suave">
                              Vaga não disponível
                            </p>

                            <p className="m-0 mt-0.5 text-sm text-suave">
                              Esta vaga não está mais disponível. Enviada em{" "}
                              {data(candidatura.enviadaEm)}
                            </p>
                          </>
                        )}
                      </div>

                      <div className="-mx-2.5 flex flex-wrap items-center gap-1 sm:mx-0">
                        {vaga && (
                          <Link href={`/vagas/${vaga.id}`} className={ACAO}>
                            Ver vaga
                          </Link>
                        )}

                        <BotaoDeApagar
                          acao={retirarCandidatura.bind(null, candidatura.id)}
                          pergunta={`Retirar a candidatura para "${vaga ? vaga.titulo : "esta vaga"}"?`}
                          enviando="Retirando…"
                          variante="perigoDiscreto"
                        >
                          Retirar candidatura
                        </BotaoDeApagar>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <aside className={`${ENTRAR} lg:sticky lg:top-24`} style={{ "--i": 2 } as React.CSSProperties}>
            <div className="rounded-md border border-borda bg-superficie p-5">
              <h2 className="!m-0 text-xs font-bold tracking-widest text-suave uppercase">Sua conta</h2>
              <dl className="mt-4 grid gap-4 text-sm">
                <div>
                  <dt className="text-suave">Nome</dt>
                  <dd className="m-0 font-semibold">{quem.nome}</dd>
                </div>
                <div>
                  <dt className="text-suave">E-mail</dt>
                  <dd className="m-0 font-semibold break-all">{quem.email}</dd>
                </div>
                <div>
                  <dt className="text-suave">Tipo de conta</dt>
                  <dd className="m-0 font-semibold">Candidata</dd>
                </div>
              </dl>
              <BotaoLink href="/vagas" variante="primario" className="mt-5 w-full">
                Ver as vagas <Seta />
              </BotaoLink>
            </div>
          </aside>
        </div>
        
        <SecaoApagarConta />
      </section>
    );
  }

  // ─── PAINEL DA EMPRESA ─────────────────

  if (podePublicar(quem)) {
    const [empresa, vagas, vagasArquivadas] = await Promise.all([
      buscarEmpresa(quem.empresaSlug),
      listarVagasDoAutor(quem.id),
      listarArquivadasDoAutor(quem.id),
    ]);

    const vagasAtivas = vagas.filter((vaga) => !vaga.arquivada);

    return (
      <section className="mx-auto max-w-5xl">
        <Cabecalho
          rotulo="Painel da empresa"
          nome={quem.nome}
          subtitulo={
            <>
              Você fala por{" "}
              <Link href={`/empresas/${quem.empresaSlug}`} className="font-bold text-nome">
                {empresa?.nome ?? quem.empresaSlug}
              </Link>
              .
            </>
          }
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_21rem] lg:items-start">
          <aside className={`${ENTRAR} order-first lg:sticky lg:top-24 lg:order-last`} style={{ "--i": 2 } as React.CSSProperties}>
            <div className="rounded-md border border-borda bg-superficie p-5">
              <h2 className="!m-0 text-xs font-bold tracking-widest text-suave uppercase">Ações</h2>
              <BotaoLink href="/vagas/nova" variante="primario" className="mt-4 w-full">
                Publicar nova vaga
              </BotaoLink>
              <BotaoLink href={`/empresas/${quem.empresaSlug}/editar`} variante="secundario" className="mt-2 w-full">
                Editar dados da empresa
              </BotaoLink>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-borda pt-4 text-sm">
                <div>
                  <dt className="text-suave">Vagas ativas</dt>
                  <dd className="m-0 text-xl font-bold">{vagasAtivas.length}</dd>
                </div>
                <div>
                  <dt className="text-suave">Arquivadas</dt>
                  <dd className="m-0 text-xl font-bold">{vagasArquivadas.length}</dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className={`${ENTRAR} min-w-0 space-y-12`} style={{ "--i": 1 } as React.CSSProperties}>
            <div>
              <h2 className={TITULO_DE_SECAO}>
                Vagas ativas <span className="font-semibold text-suave">({vagasAtivas.length})</span>
              </h2>

              {vagasAtivas.length === 0 ? (
                <VazioComAcao
                  titulo="Você ainda não tem vagas ativas"
                  texto="Publique a primeira para ela aparecer no mural."
                  href="/vagas/nova"
                  rotulo="Publicar nova vaga"
                />
              ) : (
                <ul className={`${LISTA_ENTRADA} mt-4 divide-y divide-borda border-y border-borda p-0`}>
                  {vagasAtivas.map((vaga) => (
                    <LinhaDeVaga
                      key={vaga.id}
                      vaga={vaga}
                      acoes={
                        <>
                          <Link href={`/vagas/${vaga.id}/editar`} className={ACAO}>
                            Editar
                          </Link>
                          <form action={arquivar} className="flex">
                            <input type="hidden" name="id" value={vaga.id} />
                            <BotaoDeEnviar enviando="Arquivando…" variante="discreto">
                              Arquivar
                            </BotaoDeEnviar>
                          </form>
                          <BotaoDeApagar
                            acao={apagar.bind(null, vaga.id)}
                            pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
                            enviando="Apagando…"
                            variante="perigoDiscreto"
                          >
                            Apagar
                          </BotaoDeApagar>
                        </>
                      }
                    />
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className={TITULO_DE_SECAO}>
                Vagas arquivadas <span className="font-semibold text-suave">({vagasArquivadas.length})</span>
              </h2>

              {vagasArquivadas.length === 0 ? (
                <p className="mt-3 text-sm text-suave">Nenhuma vaga arquivada. Arquivar tira a vaga do mural sem apagar.</p>
              ) : (
                <ul className={`${LISTA_ENTRADA} mt-4 divide-y divide-borda border-y border-borda p-0`}>
                  {vagasArquivadas.map((vaga) => (
                    <LinhaDeVaga
                      key={vaga.id}
                      vaga={vaga}
                      acoes={
                        <form action={desarquivar} className="flex">
                          <input type="hidden" name="id" value={vaga.id} />
                          <BotaoDeEnviar enviando="Desarquivando…" variante="discreto">
                            Desarquivar
                          </BotaoDeEnviar>
                        </form>
                      }
                    />
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {vagas.length === 0 && vagasArquivadas.length === 0 && (
          <SecaoApagarConta
            texto="A conta será excluída. Essa ação não pode ser desfeita."
            pergunta="Apagar a sua conta? Essa ação não pode ser desfeita."
          />
        )}
      </section>
    );
  }

  // Caso exista uma conta com papel não reconhecido.
  return (
    <section className="mx-auto max-w-3xl">
      <h1>Acesso não disponível</h1>
      <p className="text-suave">Não foi possível identificar o tipo da sua conta. Use o botão Sair no topo para trocar de conta.</p>
    </section>
  );
}
