import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { ListeTags } from "@/components/Listes"

interface LigneProps {
  titre: string
  /** Date ou visuel, dans la colonne de gauche. */
  repere: ReactNode
  to: string
  texte?: string
  tags?: string[]
  offensif?: boolean
}

/** Ligne de l'accueil, entièrement cliquable. Les autres lignes de la liste s'estompent au survol. */
export function Ligne({ titre, repere, to, texte, tags, offensif }: LigneProps) {
  return (
    <li className="ligne" data-offensif={offensif || undefined}>
      <div className="text-sm text-muted-foreground sm:pt-1">{repere}</div>
      <div>
        <h3 className="text-lg font-semibold leading-snug">
          <Link to={to} className="after:absolute after:inset-0 after:rounded-xl">{titre}</Link>
        </h3>
        {texte && <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{texte}</p>}
        {tags && <ListeTags items={tags} className="mt-4" />}
      </div>
    </li>
  )
}
