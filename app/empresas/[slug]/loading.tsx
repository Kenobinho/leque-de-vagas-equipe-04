export default function CarregandoEmpresa() {
    return (
        <section className="mx-auto max-w-5xl" aria-hidden="true">
            <div className="h-4 w-40 rounded bg-borda motion-safe:animate-pulse" />
            <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_21rem]">
                <div className="space-y-4">
                    <div className="h-4 w-20 rounded bg-borda motion-safe:animate-pulse" />
                    <div className="h-10 w-2/3 rounded bg-borda motion-safe:animate-pulse" />
                    <div className="h-4 w-1/2 rounded bg-borda motion-safe:animate-pulse" />
                    <div className="h-32 rounded bg-borda motion-safe:animate-pulse" />
                </div>
                <div className="h-56 rounded-md border border-borda bg-superficie motion-safe:animate-pulse" />
            </div>
        </section>
    );
}
