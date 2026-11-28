import { ArrowUpRight } from "lucide-react"

export interface Projeto {
  nome: string
  descricao: string
  tecnologias: string[]
  href: string
}

/**
 * Lista compacta de projetos: uma linha por projeto, tudo visível.
 * Nome | descrição | tecnologias | seta. No celular empilha.
 */
export function ProjetosLista({ projetos }: { projetos: Projeto[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {projetos.map((p) => (
        <li key={p.nome} className="border-t border-white/15 last:border-b">
          <a
            href={p.href}
            target="_blank"
            rel="noopener"
            className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 px-4 py-5 text-white no-underline transition-colors duration-200 hover:bg-white/[.06] focus-visible:bg-white/[.06] md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,.8fr)_auto]"
          >
            <h3 className="texto-sobre-shader font-display text-[1.75rem] font-normal leading-tight tracking-[-.01em]">
              {p.nome}
            </h3>

            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-6 shrink-0 text-white/60 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none md:order-last"
            />

            <p className="texto-sobre-shader col-span-2 text-base leading-snug text-white/80 md:col-span-1">
              {p.descricao}
            </p>

            <p className="texto-sobre-shader col-span-2 text-sm text-white/60 md:col-span-1 md:text-right">
              {p.tecnologias.join(", ")}
            </p>

            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
