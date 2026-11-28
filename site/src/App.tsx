import { Bot, Cpu, Gamepad2, Globe } from "lucide-react"
import { BentoGrid, type BentoItem } from "@/components/ui/bento-grid"
import { GlassFold } from "@/components/ui/glass-fold"

const GITHUB = "https://github.com/st4yrea1"

const areas = [
  { nome: "Programação", texto: "Desenvolvimento web, automações e bots.", tecnologias: "TypeScript, Next.js, Python, Go" },
  { nome: "Engenharia reversa", texto: "Análise de binários e depuração.", tecnologias: "C, C++, Assembly, x64dbg" },
  { nome: "Jogos", texto: "Criação de jogos e sistemas interativos.", tecnologias: "Lua, Roblox, Unity" },
  { nome: "Marketing digital", texto: "Criativos, copy e funis de venda.", tecnologias: "Copywriting, tráfego pago" },
]

// Textos de exemplo: troque pelos seus projetos reais (e o href pelo link de cada um).
const icone = "h-4 w-4 text-white"
const projetos: BentoItem[] = [
  {
    title: "Projeto 1",
    meta: "web",
    description: "Descreva aqui o que ele faz e qual problema resolve.",
    icon: <Globe className={icone} />,
    status: "Em destaque",
    tags: ["TypeScript", "Next.js"],
    cta: "Ver no GitHub →",
    href: GITHUB,
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Projeto 2",
    meta: "jogo",
    description: "Descreva aqui o que ele faz e qual problema resolve.",
    icon: <Gamepad2 className={icone} />,
    status: "Projeto",
    tags: ["Lua", "Roblox"],
    cta: "Ver no GitHub →",
    href: GITHUB,
  },
  {
    title: "Projeto 3",
    meta: "ferramenta",
    description: "Descreva aqui o que ele faz e qual problema resolve.",
    icon: <Cpu className={icone} />,
    status: "Projeto",
    tags: ["C++", "Assembly"],
    cta: "Ver no GitHub →",
    href: GITHUB,
  },
  {
    title: "Projeto 4",
    meta: "automação",
    description: "Descreva aqui o que ele faz e qual problema resolve.",
    icon: <Bot className={icone} />,
    status: "Projeto",
    tags: ["Python", "Bots"],
    cta: "Ver no GitHub →",
    href: GITHUB,
    colSpan: 2,
  },
]

const gap = "mt-[clamp(80px,12vw,120px)]"
const h2 = "texto-sobre-shader mb-[30px] text-[1.875rem] font-normal leading-tight tracking-[-.01em] text-white"
const link = "texto-sobre-shader py-2.5 text-white"

/** Um único shader fixo atrás da página inteira, com um véu escuro para o texto ler bem. */
function Fundo() {
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 -z-10 h-lvh bg-[#08080b]">
      <GlassFold
        color1="#4a4d5c"
        color2="#08080b"
        color3="#ece7d9"
        speed={0.45}
        scale={1}
        noise={0.12}
        className="absolute inset-0"
      />
      <div className="absolute inset-0 bg-black/50" />
    </div>
  )
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-x-[30px] gap-y-3 px-gutter py-[18px] leading-tight text-white">
      <a href="#inicio" translate="no" className={link + " no-underline hover:underline"}>
        aur4
      </a>
      <nav aria-label="Principal" className="flex flex-wrap gap-[30px]">
        {[
          ["#areas", "Áreas de atuação"],
          ["#projetos", "Projetos"],
          ["#contato", "Contato"],
        ].map(([href, rotulo]) => (
          <a key={href} href={href} className={link + " no-underline hover:underline"}>
            {rotulo}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Capa() {
  return (
    <section id="inicio" className="flex min-h-svh flex-col justify-end pb-gutter pt-[90px]">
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
        <a href="#areas" className={link}>Conheça meu trabalho</a>
        <a href="#contato" className={link}>Falar comigo</a>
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
          <h3 className="texto-sobre-shader text-[1.875rem] font-normal leading-tight text-white">{a.nome}</h3>
          <div>
            <p className="texto-sobre-shader max-w-[60ch] text-pretty text-white/85">{a.texto}</p>
            <p className="texto-sobre-shader mt-1.5 text-white">{a.tecnologias}</p>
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
      {/* -mx-4 anula o p-4 do componente, para alinhar com o título */}
      <div className="-mx-4">
        <BentoGrid items={projetos} />
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer id="contato" className="mt-[clamp(80px,12vw,120px)] flex min-h-[90svh] flex-col justify-end px-gutter pb-gutter pt-[90px]">
      <h2 className={h2}>Contato</h2>
      <p className="texto-sobre-shader mb-[30px] max-w-[40ch] text-white/85">Me chame para falar sobre o seu projeto.</p>
      <a
        href={GITHUB}
        target="_blank"
        rel="noopener"
        className="texto-sobre-shader w-fit font-display text-[clamp(2rem,7vw,4.5rem)] leading-[1.1] tracking-[-.02em] text-white"
      >
        github.com/st4yrea1<span className="sr-only"> (abre em nova aba)</span>
      </a>
      <p className="texto-sobre-shader mt-[60px] text-[.9rem] text-white/80">© {new Date().getFullYear()} aur4</p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="relative isolate min-h-svh text-white">
      <Fundo />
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
    </div>
  )
}
