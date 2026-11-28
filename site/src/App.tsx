import { GlassFold } from "@/components/ui/glass-fold"
import { cn } from "@/lib/utils"

const GITHUB = "https://github.com/st4yrea1"

const areas = [
  { nome: "Programação", texto: "Desenvolvimento web, automações e bots.", tecnologias: "TypeScript, Next.js, Python, Go" },
  { nome: "Engenharia reversa", texto: "Análise de binários e depuração.", tecnologias: "C, C++, Assembly, x64dbg" },
  { nome: "Jogos", texto: "Criação de jogos e sistemas interativos.", tecnologias: "Lua, Roblox, Unity" },
  { nome: "Marketing digital", texto: "Criativos, copy e funis de venda.", tecnologias: "Copywriting, tráfego pago" },
]

const projetos = [
  { nome: "Projeto 1", texto: "Descreva aqui o que ele faz e qual problema resolve.", link: GITHUB },
  { nome: "Projeto 2", texto: "Descreva aqui o que ele faz e qual problema resolve.", link: GITHUB },
  { nome: "Projeto 3", texto: "Descreva aqui o que ele faz e qual problema resolve.", link: GITHUB },
]

const gap = "mt-[clamp(80px,12vw,120px)]"
const h2 = "mb-[30px] text-[1.875rem] font-normal leading-tight tracking-[-.01em] text-ink"

function Header() {
  return (
    <header
      data-escuro
      className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-x-[30px] gap-y-3 px-gutter py-[18px] leading-tight text-white"
    >
      <a href="#inicio" translate="no" className="texto-sobre-shader py-2.5 text-white no-underline hover:underline">
        aur4
      </a>
      <nav aria-label="Principal" className="flex flex-wrap gap-[30px]">
        {[
          ["#areas", "Áreas de atuação"],
          ["#projetos", "Projetos"],
          ["#contato", "Contato"],
        ].map(([href, rotulo]) => (
          <a key={href} href={href} className="texto-sobre-shader py-2.5 text-white no-underline hover:underline">
            {rotulo}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Capa() {
  return (
    <section
      id="inicio"
      data-escuro
      className="relative isolate -mx-gutter flex min-h-svh flex-col justify-end overflow-hidden bg-[#08080b] px-gutter pb-gutter pt-[90px] text-white"
    >
      <GlassFold
        color1="#4a4d5c"
        color2="#08080b"
        color3="#ece7d9"
        speed={0.45}
        scale={1}
        noise={0.12}
        className="absolute inset-0 -z-10"
      />
      <h1
        translate="no"
        className="-ml-[.04em] font-display text-[clamp(7rem,34vw,28rem)] font-normal leading-[.86] tracking-[-.02em] text-white"
        style={{ fontOpticalSizing: "none", fontVariationSettings: '"opsz" 24' }}
      >
        aur4
      </h1>
      <p className="texto-sobre-shader mt-[30px] text-[1.875rem] leading-tight">Software Developer</p>
      <p className="texto-sobre-shader mt-5 max-w-[34ch] text-pretty text-white/85">
        Escrevo código, construo ferramentas e transformo ideias em projetos reais.
      </p>
      <p className="mt-5 flex flex-wrap gap-[30px]">
        <a href="#areas" className="texto-sobre-shader py-2.5 text-white">Conheça meu trabalho</a>
        <a href="#contato" className="texto-sobre-shader py-2.5 text-white">Falar comigo</a>
      </p>
    </section>
  )
}

function Areas() {
  return (
    <section id="areas" className={gap}>
      <h2 className={h2}>Áreas de atuação</h2>
      {areas.map((a) => (
        <article
          key={a.nome}
          className="mt-[60px] grid grid-cols-1 gap-x-[30px] gap-y-1.5 first-of-type:mt-0 md:grid-cols-[1fr_2fr]"
        >
          <h3 className="text-[1.875rem] font-normal leading-tight text-ink">{a.nome}</h3>
          <div>
            <p className="max-w-[60ch] text-pretty">{a.texto}</p>
            <p className="mt-1.5 text-ink">{a.tecnologias}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

function Projetos() {
  return (
    <section id="projetos" className={gap}>
      <h2 className={h2}>Projetos</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[30px]">
        {projetos.map((p, i) => (
          <article key={p.nome} className="flex min-h-[260px] flex-col justify-between gap-[30px] bg-bone p-[30px]">
            <div>
              <h3 className="mb-3 text-[1.875rem] font-normal leading-tight text-ink">{p.nome}</h3>
              <p>{p.texto}</p>
            </div>
            <a href={p.link} target="_blank" rel="noopener">
              Ver o projeto {i + 1} no GitHub<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer
      id="contato"
      data-escuro
      className="relative isolate mt-[clamp(80px,12vw,120px)] flex min-h-[90svh] flex-col justify-end overflow-hidden bg-[#08080b] px-gutter pb-gutter pt-[90px] text-white"
    >
      <GlassFold
        color1="#4a4d5c"
        color2="#08080b"
        color3="#ece7d9"
        speed={0.45}
        scale={1.15}
        noise={0.12}
        className="absolute inset-0 -z-10 -scale-y-100"
      />
      <h2 className="texto-sobre-shader mb-[30px] text-[1.875rem] font-normal leading-tight tracking-[-.01em]">
        Contato
      </h2>
      <p className="texto-sobre-shader mb-[30px] max-w-[40ch] text-white/85">
        Me chame para falar sobre o seu projeto.
      </p>
      <a
        href={GITHUB}
        target="_blank"
        rel="noopener"
        className={cn(
          "texto-sobre-shader w-fit font-display text-[clamp(2rem,7vw,4.5rem)] leading-[1.1] tracking-[-.02em] text-white"
        )}
      >
        github.com/st4yrea1<span className="sr-only"> (abre em nova aba)</span>
      </a>
      <p className="texto-sobre-shader mt-[60px] text-[.9rem] text-white/80">© {new Date().getFullYear()} aur4</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="absolute left-[-999px] z-30 bg-bone px-3.5 py-2 text-ink focus:left-gutter focus:top-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="px-gutter">
        <Capa />
        <Areas />
        <Projetos />
      </main>
      <Rodape />
    </>
  )
}
