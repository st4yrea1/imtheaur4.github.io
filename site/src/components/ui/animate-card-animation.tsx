"use client"

import { useState, type ReactNode } from "react"
import { motion, AnimatePresence, MotionConfig } from "framer-motion"

export interface StackProject {
  title: string
  description: string
  /** Captura de tela do projeto. Sem ela, o cartão mostra o ícone. */
  image?: string
  icon?: ReactNode
  tags?: string[]
  href: string
}

interface Card {
  id: number
  /** posição do projeto na lista `projects` */
  index: number
}

const positionStyles = [
  { scale: 1, y: 12 },
  { scale: 0.95, y: -16 },
  { scale: 0.9, y: -44 },
]

const exitAnimation = {
  y: 340,
  scale: 1,
  zIndex: 10,
}

const enterAnimation = {
  y: -16,
  scale: 0.9,
}

function CardContent({ project, active }: { project: StackProject; active: boolean }) {
  return (
    <div className="flex h-full w-full flex-col gap-4">
      <div className="-outline-offset-1 flex h-[200px] w-full items-center justify-center overflow-hidden rounded-xl bg-white/5 outline outline-black/10 dark:outline-white/10">
        {project.image ? (
          <img src={project.image} alt="" className="h-full w-full select-none object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-4 text-foreground" aria-hidden="true">
            <span className="[&>svg]:h-12 [&>svg]:w-12 [&>svg]:stroke-[1.25]">{project.icon}</span>
            <span className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              {project.tags?.map((tag) => (
                <span key={tag} className="rounded-md bg-white/10 px-2 py-1">
                  #{tag}
                </span>
              ))}
            </span>
          </div>
        )}
      </div>
      <div className="flex w-full items-center justify-between gap-2 px-3 pb-6">
        <div className="flex min-w-0 flex-1 flex-col leading-snug">
          <span className="truncate font-medium text-foreground">{project.title}</span>
          <span className="line-clamp-2 text-sm text-muted-foreground">{project.description}</span>
        </div>
        <a
          href={project.href}
          target="_blank"
          rel="noopener"
          tabIndex={active ? 0 : -1}
          className="flex h-10 shrink-0 cursor-pointer select-none items-center gap-0.5 rounded-full bg-foreground pl-4 pr-3 text-sm font-medium text-background no-underline"
        >
          Ver no GitHub
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M9.5 18L15.5 12L9.5 6" />
          </svg>
          <span className="sr-only">: {project.title} (abre em nova aba)</span>
        </a>
      </div>
    </div>
  )
}

function AnimatedCard({
  card,
  position,
  project,
  isAnimating,
}: {
  card: Card
  position: number
  project: StackProject
  isAnimating: boolean
}) {
  const { scale, y } = positionStyles[position] ?? positionStyles[2]
  const zIndex = position === 0 && isAnimating ? 10 : 3 - position

  const exitAnim = position === 0 ? exitAnimation : undefined
  const initialAnim = position === 2 ? enterAnimation : undefined
  const active = position === 0

  return (
    <motion.div
      key={card.id}
      initial={initialAnim}
      animate={{ y, scale }}
      exit={exitAnim}
      transition={{
        type: "spring",
        duration: 1,
        bounce: 0,
      }}
      style={{
        zIndex,
        left: "50%",
        x: "-50%",
        bottom: 0,
      }}
      // só o cartão da frente recebe foco e leitura; os de trás são decoração
      inert={!active}
      aria-hidden={!active}
      className="absolute flex h-[280px] w-[92%] max-w-[512px] items-center justify-center overflow-hidden rounded-t-xl border-x border-t border-border bg-card p-1 shadow-lg will-change-transform"
    >
      <CardContent project={project} active={active} />
    </motion.div>
  )
}

export default function AnimatedCardStack({ projects }: { projects: StackProject[] }) {
  const visible = Math.min(3, projects.length)
  const [cards, setCards] = useState<Card[]>(() =>
    Array.from({ length: visible }, (_, i) => ({ id: i + 1, index: i }))
  )
  const [isAnimating, setIsAnimating] = useState(false)
  const [nextId, setNextId] = useState(visible + 1)

  const handleAnimate = () => {
    setIsAnimating(true)

    const nextIndex = (cards[cards.length - 1].index + 1) % projects.length

    setCards([...cards.slice(1), { id: nextId, index: nextIndex }])
    setNextId((prev) => prev + 1)
    setIsAnimating(false)
  }

  const atual = cards[0].index

  return (
    // "user": quem pediu menos movimento no sistema vê a troca sem animação
    <MotionConfig reducedMotion="user">
      <div className="flex w-full flex-col items-center justify-center pt-2">
        <div className="relative h-[380px] w-full max-w-[644px] overflow-hidden">
          <AnimatePresence initial={false}>
            {cards.slice(0, 3).map((card, position) => (
              <AnimatedCard
                key={card.id}
                card={card}
                position={position}
                project={projects[card.index]}
                isAnimating={isAnimating}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="relative z-10 -mt-px flex w-full items-center justify-center gap-4 border-t border-border py-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            Projeto {atual + 1} de {projects.length}
          </p>
          <button
            type="button"
            onClick={handleAnimate}
            className="flex h-9 cursor-pointer select-none items-center justify-center gap-1 overflow-hidden rounded-lg border border-border bg-background px-3 font-medium text-secondary-foreground transition-all hover:bg-secondary/80 active:scale-[0.98]"
          >
            Próximo projeto
          </button>
        </div>
      </div>
    </MotionConfig>
  )
}
