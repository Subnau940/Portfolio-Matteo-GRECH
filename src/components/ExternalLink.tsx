import type { AnchorHTMLAttributes } from "react"

/** Lien ouvert dans un nouvel onglet, annoncé comme tel aux lecteurs d'écran. */
export function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  )
}
