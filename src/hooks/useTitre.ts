import { useEffect } from "react"

const TITRE_SITE = "Mattéo Grech · Cybersécurité et réseaux"

/** Titre de l'onglet propre à chaque page ; sans argument, celui du site. */
export function useTitre(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · Mattéo Grech` : TITRE_SITE
  }, [page])
}
