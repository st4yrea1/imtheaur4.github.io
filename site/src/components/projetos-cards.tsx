import type { PointerEvent } from "react"
import { ArrowUpRight } from "lucide-react"
import { Revela } from "@/components/revela"

/** Guarda onde o mouse está dentro do cartão, para o halo de luz seguir. */
function seguirMouse(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
}

export interface Projeto {
  nome: string
  descricao: string
  /** Ex.: "Em breve", "Em desenvolvimento". Some quando o projeto estiver pronto. */
  status?: string
  tecnologias?: string[]
  /** Com link, o cartão inteiro abre o projeto em nova aba. Sem link, é só informação. */
  href?: string
}

/** Cartões minimalistas: borda fina, cantos retos, só o essencial. */
export function ProjetosCards({ projetos }: { projetos: Projeto[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
      {projetos.map((p, i) => {
        const conteudo = (
          <>
            {/* halo de luz que acompanha o mouse; só decoração */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none [background:radial-gradient(240px_circle_at_var(--mx,50%)_var(--my,50%),rgb(255_255_255/0.14),transparent_70%)]"
            />
            <span className="relative block">
              <span className="flex items-start justify-between gap-4">
                <h3 className="texto-sobre-shader font-display text-[1.75rem] font-normal leading-tight tracking-[-.01em]">
                  {p.nome}
                </h3>
                {p.href && (
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-1 size-5 shrink-0 text-white/60 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
                  />
                )}
              </span>
              <span className="texto-sobre-shader mt-2 block max-w-[32ch] text-base leading-snug text-white/75">
                {p.descricao}
              </span>
            </span>

            {(p.status || p.tecnologias?.length) && (
              <span className="texto-sobre-shader relative flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-white/60">
                <span>{p.status}</span>
                <span>{p.tecnologias?.join(", ")}</span>
              </span>
            )}
          </>
        )

        const caixa =
          "group relative flex min-h-[200px] flex-col justify-between gap-8 overflow-hidden border border-white/15 bg-black/40 p-6 text-white no-underline"

        return (
          <Revela as="li" key={p.nome} atraso={i * 110} className="flex">
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noopener"
                onPointerMove={seguirMouse}
                className={`${caixa} w-full transition-colors duration-200 hover:border-white/45 focus-visible:border-white/45`}
              >
                {conteudo}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <div onPointerMove={seguirMouse} className={`${caixa} w-full`}>
                {conteudo}
              </div>
            )}
          </Revela>
        )
      })}
    </ul>
  )
}
