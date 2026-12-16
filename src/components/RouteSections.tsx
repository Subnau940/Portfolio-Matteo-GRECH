import { useEffect, useState, type CSSProperties } from "react"

export interface Section {
  id: string
  titre: string
}

/** Sommaire de l'accueil dessiné comme une route : il avance et vire du bleu au rouge avec la lecture. */
export function RouteSections({ sections }: { sections: Section[] }) {
  const [actif, setActif] = useState(0)

  useEffect(() => {
    const mesurer = () => {
      const enBas = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      let i = 0
      sections.forEach((s, n) => {
        const haut = document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity
        if (haut < window.innerHeight * 0.4) i = n
      })
      setActif(enBas ? sections.length - 1 : i)
    }
    mesurer()
    window.addEventListener("scroll", mesurer, { passive: true })
    window.addEventListener("resize", mesurer)
    return () => {
      window.removeEventListener("scroll", mesurer)
      window.removeEventListener("resize", mesurer)
    }
  }, [sections])

  return (
    <nav aria-label="Sections de la page" className="sommaire" style={{ "--avance": actif / (sections.length - 1) } as CSSProperties}>
      <ul>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} data-passe={i < actif || undefined} aria-current={i === actif ? "true" : undefined}>
              {s.titre}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
