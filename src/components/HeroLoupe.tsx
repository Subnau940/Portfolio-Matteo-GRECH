import { useEffect, useRef, useState } from "react"
import { ArrowRight, Download } from "lucide-react"
import { Link } from "react-router-dom"
import { CV_URL } from "@/lib/links"

const REPOS = { x: 0.78, y: 0.46 }

/**
 * Ouverture de l'accueil : un disque rouge suit la souris et révèle « l'envers » du titre.
 * Le même texte complet est donné aux lecteurs d'écran, et le bouton suffit au clavier et au tactile.
 */
export function HeroLoupe() {
  const ref = useRef<HTMLElement>(null)
  const [attaque, setAttaque] = useState(false)

  useEffect(() => {
    const hero = ref.current
    if (!hero) return
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const pos = { ...REPOS }
    let cible = { ...REPOS }
    let image = 0

    const suivre = () => {
      const pas = calme ? 1 : 0.14
      pos.x += (cible.x - pos.x) * pas
      pos.y += (cible.y - pos.y) * pas
      hero.style.setProperty("--x", `${pos.x * 100}%`)
      hero.style.setProperty("--y", `${pos.y * 100}%`)
      const reste = Math.abs(cible.x - pos.x) + Math.abs(cible.y - pos.y)
      image = reste > 0.0005 ? requestAnimationFrame(suivre) : 0
    }
    const viser = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const r = hero.getBoundingClientRect()
      cible = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
      if (!image) image = requestAnimationFrame(suivre)
    }
    hero.addEventListener("pointermove", viser)
    return () => {
      hero.removeEventListener("pointermove", viser)
      cancelAnimationFrame(image)
    }
  }, [])

  return (
    <section ref={ref} className="hero" data-attaque={attaque || undefined}>
      <div className="hero-couche">
        <h1 className="hero-titre">
          <span>Je sécurise</span> <span>des réseaux.</span>
          <span className="sr-only"> J'apprends à les attaquer.</span>
        </h1>
      </div>
      <div className="hero-couche hero-envers" aria-hidden="true">
        <p className="hero-titre">
          <span>J'apprends à</span> <span>les attaquer.</span>
        </p>
      </div>

      <div className="hero-pied">
        <div>
          <p className="max-w-xl text-lg leading-relaxed">
            <strong className="font-semibold">Mattéo Grech, cybersécurité et réseaux.</strong> Technicien réseau N2 en
            alternance sur plus de 1&nbsp;500 sites, en Bachelor Cybersécurité. Cap sur la Red Team.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/experiences" className="btn hero-btn-plein">
              Voir mon parcours <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a href={CV_URL} download className="btn hero-btn">
              <Download aria-hidden="true" className="h-4 w-4" /> Télécharger le CV
            </a>
          </div>
        </div>
        <button type="button" className="btn hero-btn" onClick={() => setAttaque((a) => !a)}>
          {attaque ? "Revenir côté défense" : "Passer côté attaque"}
        </button>
      </div>
    </section>
  )
}
