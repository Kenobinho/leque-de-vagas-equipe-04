export default function CarregandoDetalheDaVaga() {
  return (
    <section className="space-y-6" aria-hidden="true">
      <div className="h-5 w-36 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="space-y-4 rounded-xl border border-borda bg-superficie p-6">
        <div className="flex gap-2">
          <div className="h-6 w-20 rounded-full bg-borda motion-safe:animate-pulse" />
          <div className="h-6 w-16 rounded-full bg-borda motion-safe:animate-pulse" />
        </div>
        <div className="h-9 w-3/4 rounded-lg bg-borda motion-safe:animate-pulse" />
        <div className="h-5 w-1/2 rounded bg-borda motion-safe:animate-pulse" />
        <div className="h-32 rounded-lg bg-borda motion-safe:animate-pulse" />
      </div>
    </section>
  );
}