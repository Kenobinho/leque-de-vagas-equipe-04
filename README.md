# Leque de Vagas · equipe leque-de-vagas-equipe-04

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo. Projeto do curso Introdução ao Next.js (NickDev, 2026.2).

- **No ar:** https://leque-de-vagas-equipe-04.vercel.app
- **Os dados:** API do Leque de Vagas (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`)

## A equipe

| Pessoa             | Frente                   | O que carrega                                                   |
| :----------------- | :----------------------- | :-------------------------------------------------------------- |
| Flávia             | 1 · Vaga                 | A vaga: publicar, editar, apagar, desarquivar                   |
| Lucas Rodrigues    | 2 · Empresa              | A listagem, a página e o perfil da empresa, o painel da empresa |
| Colega da Frente 3 | 3 · Pessoa e candidatura | Entrar, cadastro, candidatura, apagar a conta                   |
| Arthur             | 4 · Busca e números      | O mural, os filtros na URL, os números, arquivar, desistir      |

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

As regras de quem pode o quê estão em um arquivo só, o `lib/permissoes.ts`. A tela usa para decidir o que mostrar e a Server Action usa a mesma função para decidir se faz. A API não tem login: se a ação não conferir, a regra não existe. A tabela completa está no `PERMISSOES.md`.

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
| `/empresas/[slug]` | Dinâmica | `app/empresas/[slug]/page.tsx`             | Perfil corporativo da empresa (ex: `/empresas/tech-solutions`). |
| `/termos`          | Estática | `app/(institucional)/termos/page.tsx`      | Termos e condições de uso da plataforma.                        |
| `/privacidade`     | Estática | `app/(institucional)/privacidade/page.tsx` | Política de privacidade e conformidade com a LGPD.              |

### ⚙️ Rotas Especiais do Sistema (Next.js)

- **Página 404 (`app/not-found.tsx`):** Exibida automaticamente quando o usuário tenta acessar uma rota ou vaga inexistente.
- **Carregamento (`app/loading.tsx`):** Estado visual de espera (_loading_) enquanto as páginas são renderizadas.
- **Tratamento de Erros (`app/error.tsx`):** _Error Boundary_ cliente para capturar falhas inesperadas e permitir tentar novamente via botão.

## 🏢 Frente 2 · Empresa

- **API da equipe:** `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas-equipe-04`
- **Rotas:** `/empresas` (listagem), `/empresas/[slug]` (perfil público com abas acessíveis) e `/empresas/[slug]/editar` (edição restrita).
- **Decisão técnica:** Removi o link de edição da página pública `/empresas/[slug]` para mantê-la estática (`●`) e igual para todos os visitantes, concentrando a edição no `/painel` e validando `podeEditarEmpresa` em três camadas (`proxy.ts`, página e Server Action antes do Zod).
- **O que quebrou no caminho:** No Next.js 16, o `matcher` do `proxy.ts` exige que todos os caminhos comecem exatamente com `/` e os `params` dinâmicos precisam de `await` antes de ler o `slug`.

## 🔄 Cache e Atualização dos Dados (Frente 4)

- As vagas são buscadas externamente via `lib/api.ts` com `revalidate: 60` (ISR).
- **No pior caso, uma vaga nova leva até 60 segundos para aparecer no site publicado** após ser adicionada na fonte de dados (o próximo acesso depois desse intervalo dispara a revalidação em segundo plano).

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
