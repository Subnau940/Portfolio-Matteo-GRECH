import type { CSSProperties } from "react"
import { Link } from "react-router-dom"
import { ROUTE } from "@/data/parcours"

/**
 * Le parcours dessiné comme une route réseau : un saut par étape.
 * Trait bleu plein = chemin parcouru, trait rouge pointillé = ce qui reste à faire.
 * Verticale sur mobile, horizontale à partir de lg (styles .route dans index.css).
 */
export function RouteParcours() {
  return (
    <ol className="route">
      {ROUTE.map((etape, i) => (
        <li
          key={`${etape.date}-${etape.lieu}`}
          className="route-etape"
          data-etat={etape.etat}
          style={{ "--i": i } as CSSProperties}
        >
          <Link
            to={`/experiences#${etape.ancre}`}
            aria-current={etape.etat === "actuel" ? "step" : undefined}
            className="group block lg:pr-4"
          >
            <span className="route-date block text-sm">{etape.date}</span>
            <span className="mt-1 block font-semibold text-foreground underline-offset-4 group-hover:underline">
              {etape.lieu}
            </span>
            <span className="block text-sm leading-snug text-muted-foreground">{etape.role}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
