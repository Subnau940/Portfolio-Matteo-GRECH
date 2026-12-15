import { useEffect, useRef } from "react"
import { useLocation, useNavigationType } from "react-router-dom"

/**
 * À chaque changement de page : remonte en haut (ou va à l'ancre) et place le focus
 * sur le contenu, pour que clavier et lecteurs d'écran suivent la navigation.
 * Sur Précédent / Suivant, on laisse le navigateur restaurer la position.
 */
export function RouteFocus() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const premierRendu = useRef(true)

  useEffect(() => {
    const initial = premierRendu.current
    premierRendu.current = false
    if (navigationType === "POP" && !initial) return

    const cible = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (cible) {
      cible.scrollIntoView()
    } else if (!initial) {
      window.scrollTo(0, 0)
    }
    if (!initial) document.getElementById("contenu")?.focus({ preventScroll: true })
    // navigationType accompagne pathname/hash : il ne doit pas déclencher l'effet à lui seul.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])

  return null
}
