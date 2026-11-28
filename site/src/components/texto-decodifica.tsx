import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

const GLIFOS = "0123456789abcdef"

const menosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Cada letra se resolve em um momento; antes disso mostra um dígito hex qualquer. */
function embaralhar(texto: string, progresso: number) {
  const n = texto.length
  return Array.from(texto, (letra, i) => {
    if (letra === " ") return letra
    const limite = 0.25 + 0.75 * (i / n)
    return progresso >= limite ? letra : GLIFOS[Math.floor(Math.random() * GLIFOS.length)]
  }).join("")
}

interface Props {
  texto: string
  /** quanto esperar antes de começar (ms) */
  atrasoMs?: number
  duracaoMs?: number
  className?: string
  style?: CSSProperties
  /** false segura a animação (ex.: até a fonte carregar). Padrão: true. */
  ativo?: boolean
  /** true: espera o texto aparecer na tela para decodificar (para títulos mais abaixo). */
  aoEntrar?: boolean
}

/**
 * Texto que "decodifica": começa como dígitos hex e vira o texto final, letra por letra.
 * Roda ao carregar (ou ao entrar na tela) e de novo ao passar o mouse. Leitores de tela
 * leem só o texto final, e quem pediu menos movimento no sistema vê o texto direto.
 */
export function TextoDecodifica({
  texto,
  atrasoMs = 0,
  duracaoMs = 900,
  className,
  style,
  ativo = true,
  aoEntrar = false,
}: Props) {
  // quem vai decodificar ao entrar na tela já nasce embaralhado
  const [exibido, setExibido] = useState(() => (aoEntrar && !menosMovimento() ? embaralhar(texto, 0) : texto))
  const raiz = useRef<HTMLSpanElement>(null)
  const quadro = useRef(0)

  const rodar = useCallback(
    (espera: number) => {
      if (menosMovimento()) return
      cancelAnimationFrame(quadro.current)
      const inicio = performance.now() + espera
      let ultimoSorteio = -Infinity

      const passo = (agora: number) => {
        const t = agora - inicio
        const progresso = Math.max(0, Math.min(t / duracaoMs, 1))
        if (progresso >= 1) {
          setExibido(texto)
          return
        }
        // sorteia dígitos novos ~18x por segundo, para não piscar rápido demais
        const fatia = Math.floor(t / 55)
        if (fatia !== ultimoSorteio) {
          ultimoSorteio = fatia
          setExibido(embaralhar(texto, progresso))
        }
        quadro.current = requestAnimationFrame(passo)
      }
      quadro.current = requestAnimationFrame(passo)
    },
    [texto, duracaoMs]
  )

  // ao montar (a capa)
  useEffect(() => {
    if (aoEntrar || !ativo) return
    rodar(atrasoMs)
    return () => cancelAnimationFrame(quadro.current)
  }, [rodar, atrasoMs, aoEntrar, ativo])

  // ao entrar na tela (os títulos)
  useEffect(() => {
    if (!aoEntrar || !ativo) return
    const el = raiz.current
    if (!el) return
    if (menosMovimento() || !("IntersectionObserver" in window)) {
      setExibido(texto)
      return
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          rodar(atrasoMs)
          observador.disconnect()
        }
      },
      { threshold: 0.6 }
    )
    observador.observe(el)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(quadro.current)
    }
  }, [rodar, atrasoMs, aoEntrar, ativo, texto])

  return (
    <span ref={raiz} className={className} style={style} onPointerEnter={() => rodar(0)}>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">{exibido}</span>
    </span>
  )
}
