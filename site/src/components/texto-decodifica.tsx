import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

const GLIFOS = "0123456789abcdef"

/** Cada letra se resolve em um momento; antes disso mostra um dígito hex qualquer. */
function embaralhar(texto: string, progresso: number) {
  const n = texto.length
  return Array.from(texto, (letra, i) => {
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
}

/**
 * Texto que "decodifica": começa como dígitos hex e vira o texto final, letra por letra.
 * Roda ao carregar e de novo ao passar o mouse. Leitores de tela leem só o texto final,
 * e quem pediu menos movimento no sistema vê o texto direto.
 */
export function TextoDecodifica({ texto, atrasoMs = 0, duracaoMs = 900, className, style }: Props) {
  const [exibido, setExibido] = useState(texto)
  const quadro = useRef(0)

  const rodar = useCallback(
    (espera: number) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      cancelAnimationFrame(quadro.current)
      const inicio = performance.now() + espera
      let ultimoSorteio = -1

      const passo = (agora: number) => {
        const t = agora - inicio
        const progresso = Math.max(0, Math.min(t / duracaoMs, 1))
        // sorteia dígitos novos ~18x por segundo, para não piscar rápido demais
        const fatia = Math.floor(t / 55)
        if (progresso >= 1) {
          setExibido(texto)
          return
        }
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

  useEffect(() => {
    rodar(atrasoMs)
    return () => cancelAnimationFrame(quadro.current)
  }, [rodar, atrasoMs])

  return (
    <span className={className} style={style} onPointerEnter={() => rodar(0)}>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">{exibido}</span>
    </span>
  )
}
