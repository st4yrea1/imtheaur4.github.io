import { ArrowUpRight } from "lucide-react"

export interface Projeto {
  nome: string
  descricao: string
  tecnologias: string[]
  href: string
}

// ease-out exponencial: começa rápido e assenta devagar
const suave = "ease-[cubic-bezier(.16,1,.3,1)]"

/**
 * Índice de projetos: o nome é o conteúdo. Em telas com mouse, passar o mouse
 * (ou focar com o teclado) abre a linha e escurece as outras. Em telas de
 * toque, onde não existe hover, tudo já vem aberto.
 */
export function ProjetosLista({ projetos }: { projetos: Projeto[] }) {
  return (
    <ul className="group/lista m-0 list-none p-0">
      {projetos.map((p) => (
        <li key={p.nome} className="border-t border-white/15 last:border-b">
          <a
            href={p.href}
            target="_blank"
            rel="noopener"
            className={[
              "group/linha block py-6 text-white no-underline transition-opacity duration-300 md:py-8",
              "group-hover/lista:[&:not(:hover)]:opacity-35",
              "group-focus-within/lista:[&:not(:focus-within)]:opacity-35",
            ].join(" ")}
          >
            <span className="flex items-baseline justify-between gap-6">
              <h3
                className={[
                  "texto-sobre-shader font-display text-[clamp(2.25rem,7vw,5.5rem)] font-normal leading-none tracking-[-.02em]",
                  "transition-transform duration-500 motion-reduce:transition-none",
                  suave,
                  "group-hover/linha:translate-x-3 group-focus-visible/linha:translate-x-3 motion-reduce:group-hover/linha:translate-x-0",
                ].join(" ")}
                style={{ fontOpticalSizing: "none", fontVariationSettings: '"opsz" 24' }}
              >
                {p.nome}
              </h3>
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.25}
                className={[
                  "size-[clamp(1.75rem,4vw,3rem)] shrink-0 self-center opacity-50 transition duration-500 motion-reduce:transition-none",
                  suave,
                  "group-hover/linha:translate-x-1 group-hover/linha:-translate-y-1 group-hover/linha:opacity-100",
                  "group-focus-visible/linha:opacity-100",
                ].join(" ")}
              />
            </span>

            {/* a linha abre: 0fr -> 1fr; em telas sem hover já nasce aberta */}
            <span
              className={[
                "grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
                suave,
                "group-hover/linha:grid-rows-[1fr] group-hover/linha:opacity-100",
                "group-focus-visible/linha:grid-rows-[1fr] group-focus-visible/linha:opacity-100",
                "[@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100",
              ].join(" ")}
            >
              <span className="min-h-0 overflow-hidden">
                <span className="flex flex-col gap-3 pt-4 md:flex-row md:items-baseline md:justify-between md:gap-10">
                  <span className="texto-sobre-shader max-w-[50ch] text-pretty text-white/85">{p.descricao}</span>
                  <span className="texto-sobre-shader shrink-0 text-[.95rem] text-white/70">
                    {p.tecnologias.join(", ")}
                  </span>
                </span>
              </span>
            </span>

            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
