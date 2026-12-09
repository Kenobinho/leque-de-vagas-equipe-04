import { buscarEmpresa } from "@/lib/api";

type Contexto = {
  params: Promise<{ slug: string }>;
};

export async function GET(_requisicao: Request, { params }: Contexto) {
  const { slug } = await params;

  try {
    const empresa = await buscarEmpresa(slug);
    if (!empresa) {
      return Response.json({ erro: "Empresa não encontrada." }, { status: 404 });
    }
    return Response.json(empresa);
  } catch {
    return Response.json({ erro: "Não foi possível consultar a API agora." }, { status: 502 });
  }
}
