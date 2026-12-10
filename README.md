# Leque de Vagas · equipe leque-de-vagas-equipe-04

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo. Projeto do curso Introdução ao Next.js (NickDev, 2026.2), na disciplina Tecnologia para Front-end Avançado, com a professora Nicoly Almeida.

- **No ar:** https://leque-de-vagas-equipe-04.vercel.app
- **Os dados:** API do Leque de Vagas (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`)
- **Documentação da API:** https://aulas.umlequedetecnologia.com.br/material/introducao-nextjs/projeto/api.html

## A equipe

| Pessoa              | Frente                   | O que carrega                                                   |
| :------------------ | :----------------------- | :-------------------------------------------------------------- |
| Flávia Rhuana P. S. | 1 · Vaga                 | A vaga: publicar, editar, apagar, desarquivar                   |
| Lucas Rodrigues     | 2 · Empresa              | A listagem, a página e o perfil da empresa, o painel da empresa |
| Lucas Aguiar        | 3 · Pessoa e candidatura | Entrar, cadastro, candidatura, apagar a conta                   |
| Arthur Vinicio      | 4 · Busca e números      | O mural, os filtros na URL, os números, arquivar, desistir      |

Um componente é uma partícula de código que é integrada ao sistema, de acordo com sua função original, trazendo praticidade e fluidez ao código, além de facilitar o trabalho de refatoração do código, visto que um único componente pode ser usado inúmeras vezes no nosso código sem que precisemos repeti-lo uma única vez. Assim, não precisamos dar 'CTRL + F' para procurar código quebrado que precisa ser corrigido.

## Rodar na sua máquina

Precisa do Node 20 ou mais novo.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abra o `.env.local` e preencha o `AUTH_SECRET`. Gere um com `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`. Ele não vai para o Git; na Vercel, fica em Settings → Environment Variables. O `AUTH_TRUST_HOST` só serve para o `npm start` na sua máquina.

Para entrar, use as contas de exemplo da API (senha `leque1234`): `ana@exemplo.com` publica pela Aurora Tech, `bruno@exemplo.com` pela Nuvem Rosa e `carla@exemplo.com` é candidata. Também dá para criar uma conta em `/cadastro`.

## As regras de negócio

As regras de quem pode o quê ficam todas em um arquivo só, o `lib/permissoes.ts`. A tela usa pra decidir o que mostrar e a Server Action usa a mesma função pra decidir se faz. Como a API não tem login, se a ação não conferir a regra não existe. A tabela completa está no `PERMISSOES.md`.

- Só a conta de empresa publica vaga, e sempre pela empresa dela.
- Só quem publicou a vaga edita, arquiva, desarquiva e apaga.
- Só candidata se candidata.
- Só quem fala por uma empresa edita o perfil dela: o Bruno abre `/empresas/aurora-tech/editar` e é recusado.
- Vaga sem dono (`autorId: null`) não é alterada pelo site.

## 🗺️ Rotas da Aplicação

| Rota               | Tipo     | Arquivo de Origem                          | Descrição                                                       |
| :----------------- | :------- | :----------------------------------------- | :-------------------------------------------------------------- |
| `/`                | Estática | `app/page.tsx`                             | Página inicial da plataforma (Home).                            |
| `/vagas`           | Estática | `app/vagas/page.tsx`                       | Listagem geral com todas as vagas disponíveis.                  |
| `/vagas/[id]`      | Dinâmica | `app/vagas/[id]/page.tsx`                  | Detalhes de uma vaga específica (ex: `/vagas/1`).               |
| `/empresas/[slug]` | Estática | `app/empresas/[slug]/page.tsx`             | Perfil corporativo da empresa (ex: `/empresas/aurora-tech`).    |
| `/termos`          | Estática | `app/(institucional)/termos/page.tsx`      | Termos e condições de uso da plataforma.                        |
| `/privacidade`     | Estática | `app/(institucional)/privacidade/page.tsx` | Política de privacidade e conformidade com a LGPD.              |

### ⚙️ Rotas Especiais do Sistema (Next.js)

- **Página 404 (`app/not-found.tsx`):** Exibida automaticamente quando o usuário tenta acessar uma rota ou vaga inexistente.
- **Carregamento (`app/loading.tsx`):** Estado visual de espera (_loading_) enquanto as páginas são renderizadas.
- **Tratamento de Erros (`app/error.tsx`):** _Error Boundary_ cliente para capturar falhas inesperadas e permitir tentar novamente via botão.

### 💼 Frente 1 · Vaga

- **Rotas e componentes:** `/vagas/[id]` (detalhe estático), `/vagas/nova` (criação), `/vagas/[id]/editar` (edição e exclusão), `FormularioDeVaga`, `CardDeVaga`, `DescricaoDaVaga`, `BotaoCopiarLink` e componentes base em `components/ui/`.
- **Decisões técnicas:**
  - Reaproveitei o mesmo `FormularioDeVaga` para criar e editar vagas passando a Server Action e os dados iniciais por props, evitando duplicar campos e regras do `EsquemaDaVaga`.
  - Mantive `/vagas/[id]` sem ações de edição para continuar estática no build, concentrando edição e exclusão em `/vagas/[id]/editar` e integrando a lista de arquivadas com `desarquivar` no `/painel`.
  - Como a API não exige token nas rotas de escrita, validei a sessão e o dono da vaga (`podeEditarVaga` / `podeArquivar`) dentro das Server Actions antes de gravar, usando `Promise.all` para buscar usuário e vaga em paralelo e `updateTag("vagas")` para atualizar o cache na hora.
  - Estruturei os tokens de cor e tema claro/escuro em `@theme` e `@layer base` no `globals.css` (sem JS no alternador de tema, usando `#tema:checked`), isolando o CSS legado das outras telas em `@layer components` para não quebrar o layout durante a migração.
- **O que quebrou no caminho:** Com `useActionState` no React 19, o checkbox `aceitaIniciante` perdia o estado marcado quando o formulário voltava com erro de validação; resolvi adicionando `key={JSON.stringify(valores)}` no `<form>` para sincronizar os campos com o retorno da ação.
- **O que ficou em aberto:**
  - Os campos `area` e `senioridade` no `FormularioDeVaga` ainda são inputs de texto livre em vez de `<select>` com opções padronizadas.
  - As classes antigas isoladas em `@layer components` no `globals.css` (404, páginas institucionais e perfil da empresa) ainda usam cores fixas em hexadecimal e precisam migrar para os tokens do `@theme`.
- **O que preciso compreender:** o ciclo interno de invalidação de cache das rotas estáticas quando a aplicação vai para produção. Embora eu já saiba configurar o `generateStaticParams` em `/vagas/[id]` para pré-gerar a página no build e chamar o `updateTag("vagas")` nas Server Actions logo após criar, editar, apagar ou desarquivar uma vaga, ainda quero compreender melhor como o Next.js gerencia essa reconstrução fora do ambiente local — especificamente em que momento a versão antiga é descartada no servidor, como a nova página é regerada sem comprometer o desempenho e de que forma o revalidate de 60 segundos interage com essa limpeza sob demanda para evitar a exibição de dados desatualizados.

## 🏢 Frente 2 · Empresa

- **API da equipe:** `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`
- **Rotas:** `/empresas` (listagem), `/empresas/[slug]` (perfil público com abas acessíveis), `/empresas/[slug]/editar` (edição restrita) e `GET /api/empresas/[slug]` (a empresa em JSON).
- **Decisão técnica:** tirei o botão de editar perfil da página pública da empresa. Eu queria que a `/empresas/[slug]` continuasse estática (`●`), igual pra todo mundo. Se a página lesse a sessão pra mostrar o botão só pro dono, ela virava dinâmica (`ƒ`) e perdia o cache, então descartei essa ideia. O link de editar ficou no painel da empresa e a edição em si é em `/empresas/[slug]/editar`. A regra `podeEditarEmpresa` eu conferi na página de editar e na Server Action, antes do Zod. O `proxy.ts` só garante que quem entra nessa rota está logada. Só esconder na tela não bastava, porque a API não tem login e dava pra mandar o formulário com o `slug` de outra empresa.
- **O que quebrou no caminho:** no Next.js 16 o `matcher` do `proxy.ts` só aceita caminho que começa com `/`. E o `params` das rotas dinâmicas vem como Promise, aí precisei usar `await` antes de pegar o `slug`.
- **O que ficou de fora:** o painel da empresa não mostra quantas candidaturas cada vaga tem. A API não manda mais esse número e a função de contar seria da frente 3 (ela nem existe no projeto), então escolhi não duplicar e deixar de fora.
- **As regras que a minha frente confere:** apenas o responsável da empresa consegue editar o perfil, senão qualquer pessoa com conta de empresa ia conseguir editar as outras pessoas, e somente o dono da vaga consegue deletar e arquivá-la no painel, pelo mesmo motivo. A tela só oculta o botão.
- **O que foi mais difícil:** a parte mais difícil foi resolver conflito, e durante o projeto aconteceram uns 4. Aí eu tive que ler tudinho e entendi o que era pra ficar e o que era pra sair.
- **O que ainda não domino:** o tal do `"use server"` e `"use client"`, eu nunca sei quando é necessário um ou outro.

## 🧑 Frente 3 · Pessoa e Candidatura

- **O que minha frente contempla:** cadastro de pessoas, login, envio de candidaturas, visualização das próprias candidaturas no painel e exclusão da própria conta.
- **Cadastro:** implementei um formulário com nome, e-mail, senha e confirmação de senha. Utilizei o Zod para validar os dados antes de enviá-los à API. Também mantive a confirmação de senha apenas para a validação, sem enviá-la no cadastro. Depois que a API confirma o cadastro, a pessoa já é autenticada automaticamente e encaminhada para o painel.
- **Login:** utilizei o Auth.js com autenticação por credenciais. A validação das credenciais é feita pela API da equipe, e as informações da pessoa autenticada ficam disponíveis por meio da sessão. Assim, não preciso solicitar novamente nome e e-mail quando a pessoa vai realizar uma candidatura.
- **Candidatura:** decidi utilizar os dados da pessoa que está autenticada para preencher as informações da candidatura. Dessa forma, o nome e o e-mail não ficam disponíveis para edição no formulário de candidatura, evitando que alguém envie uma candidatura com os dados de outra pessoa. O formulário fica responsável por receber as habilidades informadas pela candidata.
- **Painel da pessoa candidata:** implementei uma área para visualizar os dados da conta e acompanhar as candidaturas realizadas. 
- **Retirar candidatura:** implementei a possibilidade de a pessoa retirar uma candidatura pelo próprio painel.
- **Apagar conta:** no Desafio 10, implementei a opção de excluir a própria conta, utilizando o ID obtido pela sessão, e não um ID recebido pelo formulário. A exclusão só encerra a sessão depois que a API confirma a operação. Caso a API retorne um erro, a mensagem é apresentada e a pessoa continua autenticada.
- **O que foi mais difícil:** entender como conectar o cadastro, o login, a sessão e as candidaturas sem precisar repetir informações ou confiar nos dados enviados pelo navegador. Também precisei compreender melhor a diferença entre o que é executado no servidor e o que depende da interação do usuário no navegador.
- **O que ainda estou aprendendo:** ainda tenho dúvidas sobre alguns detalhes do funcionamento de Server Components, Client Components, Server Actions e do Auth.js, principalmente sobre como essas partes se comunicam. Foi uma parte do projeto que me ajudou bastante a entender melhor o funcionamento do Next.js.

## 🔍 Frente 4 · Busca e números

- **Mural e filtros:** busca por título ou empresa, área, senioridade e vagas que aceitam iniciantes. A filtragem acontece sobre as vagas já carregadas; a normalização ignora diferenças de maiúsculas e acentos.
- **Filtros na URL:** `busca`, `area` (repetível), `senioridade` e `iniciante=1` representam o estado do mural. Os links podem ser compartilhados e restaurados; voltar/avançar também recupera as seleções.
- **Contagens:** `GET /numeros` fornece os totais do catálogo, quantas vagas aceitam iniciantes e as contagens por área e senioridade. A API evita buscar todas as vagas apenas para contar; o mural calcula à parte quantas correspondem aos filtros atuais.
- **Arquivar e reabrir:** `PATCH` altera apenas `arquivada`, preservando a vaga para que possa ser desarquivada. A ação exige que a pessoa conectada seja a autora da vaga e fica no painel da empresa.
- **Retirar candidatura:** antes do `DELETE`, a ação confirma que a sessão é de pessoa candidata e que a candidatura pertence a ela. A interface pede confirmação e apresenta erros no painel.
- **Carregamento e cache:** a listagem e as contagens usam `Suspense` com esqueletos próprios. Leituras da API são revalidadas em 60 segundos; após arquivar ou retirar candidatura, as etiquetas correspondentes são atualizadas imediatamente.
- **Acessibilidade e estilo:** os filtros interativos expõem estado com `aria-pressed`; o mural usa os tokens visuais do projeto com Tailwind 4.
- **O que foi mais difícil:** manter os filtros sincronizados entre a interface e a URL, de modo que a busca pudesse ser compartilhada e restaurada, enquanto as contagens vinham da API. 
- **O que ainda estou aprendendo:** Tive certa dificuldade com a sintaxe do TS, pois estava aprendendo React com JS. Os tipos, a forma de declarar funções etc; além dos conceitos de Client Component, Server Component, quando usar cada um etc. Ainda não entendo bem como funciona o SSR (Server Side Reendering) porque você disse numa aula que ele "cospe" o HTML, mas ainda assim não vemos as classes e o código HTML se dermos um F12. Confesso que puxo bem mais pro lado do back end rsrs


## 🎨 O design do projeto

As cores são tokens no `@theme` do `app/globals.css`. Nenhum componente novo escreve cor à mão. A fonte é a Manrope.

| Token | Para que serve | Claro | Escuro |
| :---- | :------------- | :---- | :----- |
| `fundo` | fundo da página | `#f6f6f3` | `#111316` |
| `superficie` | cartões, cabeçalho e campos | `#ffffff` | `#1a1d22` |
| `borda` | divisões e contorno de cartão | `#e4e3dd` | `#2c3038` |
| `borda-campo` | contorno de campo e botão secundário | `#7a786f` | `#80858f` |
| `principal` | texto | `#1d2024` | `#eceef1` |
| `suave` | texto de apoio | `#595d65` | `#a8adb6` |
| `marca` | o que se clica | `#1c4a73` | `#93c4e6` |
| `sobre-marca` | texto em cima da marca | `#ffffff` | `#0b1b28` |
| `nome` | nome de empresa | `#9a4b26` | `#93c4e6` |
| `sucesso` | aceita iniciante e salvo | `#27602f` | `#bfe0b4` |
| `sucesso-fundo` | fundo do sucesso | `#e3f0df` | `#213421` |
| `erro` | erro e apagar | `#a8261c` | `#ffa595` |
| `foco` | anel de foco | `#1c4a73` | `#93c4e6` |
