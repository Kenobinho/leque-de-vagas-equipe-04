"use client";

import { useId, useState } from "react";


export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  const precisaCortar = texto.length > 180;

  const textoVisivel =
    !precisaCortar || aberta ? texto : texto.substring(0, 180) + "…";

  return (
    <div className="space-y-3">
      <p id={id} className="m-0 max-w-prose text-lg leading-relaxed">
        {textoVisivel}
      </p>
      {precisaCortar && (
        <button
          type="button"
          onClick={() => setAberta(!aberta)}
          aria-expanded={aberta}
          aria-controls={id}
          className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-marca hover:underline"
        >
          {aberta ? "Ver menos" : "Ver mais"}
          <span
            aria-hidden="true"
            className="inline-block text-[10px] transition-transform motion-reduce:transition-none group-aria-expanded:rotate-180"
          >
            ▼
          </span>
        </button>
      )}
    </div>
  );
}
