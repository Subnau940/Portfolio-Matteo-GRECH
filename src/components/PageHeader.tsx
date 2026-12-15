import type { ReactNode } from "react"
import { useTitre } from "@/hooks/useTitre"

interface PageHeaderProps {
  title: string
  intro?: string
  /** Action facultative placée sous l'introduction. */
  children?: ReactNode
}

/** En-tête commun : titre et phrase d'intro. Règle aussi le titre de l'onglet. */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  useTitre(title)
  return (
    <header className="mb-12 md:mb-16">
      <h1 className="titre-page">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
      {children && <div className="mt-7">{children}</div>}
    </header>
  )
}
