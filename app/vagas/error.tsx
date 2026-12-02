"use client";   // ← obrigatório aqui. explicação na aula 03

interface ErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function Error({ error, retry }: ErrorProps) {
  return (
    <div>
      <h2>Algo deu errado nas vagas</h2>
      <button onClick={() => retry()}>Tentar de novo</button>
    </div>
  );
}