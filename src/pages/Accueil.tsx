import { useEffect, useRef, type ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ExternalLink } from "@/components/ExternalLink"
import { HeroLoupe } from "@/components/HeroLoupe"
import { Ligne } from "@/components/Ligne"
import { RouteSections, type Section } from "@/components/RouteSections"
import { SchemaNetSonar } from "@/components/SchemaNetSonar"
import { FORMATION, POSTES, STAGES } from "@/data/parcours"
import { PROJETS } from "@/data/projets"
import { useTitre } from "@/hooks/useTitre"
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/links"

const SECTIONS: Section[] = [
  { id: "profil", titre: "Profil" },
  { id: "experience", titre: "Expérience" },
  { id: "netsonar", titre: "NetSonar" },
  { id: "projets", titre: "Projets" },
  { id: "formation", titre: "Formation" },
  { id: "contact", titre: "Contact" },
]

const REFUS = new Set([7, 23, 41, 58, 76, 92])

/** Cent prompts testés, six refus restants. */
const VisuelAgent = () => (
  <svg viewBox="0 0 160 100" className="visuel">
    {Array.from({ length: 100 }, (_, i) => (
      <circle
        key={i}
        cx={17 + (i % 20) * 6.65}
        cy={33 + Math.floor(i / 20) * 8.5}
        r={2.3}
        className={REFUS.has(i) ? "fill-primary" : "fill-muted-foreground/40"}
      />
    ))}
  </svg>
)

/** Deux pare-feu en cluster entre deux réseaux. */
const VisuelInfra = () => (
  <svg viewBox="0 0 160 100" className="visuel">
    <g className="fill-none stroke-accent" strokeWidth={1.6}>
      <path d="M80 20V36M45 50V36H115V50M45 66V80H115V66" />
      <path d="M66 58H94" strokeDasharray="3 3" />
      <rect x={24} y={50} width={42} height={16} rx={3} />
      <rect x={94} y={50} width={42} height={16} rx={3} />
    </g>
    <circle cx={80} cy={17} r={5} className="fill-accent" />
    <circle cx={80} cy={83} r={5} className="fill-accent" />
  </svg>
)

const VISUELS: Record<string, ReactNode> = {
  "agent-ia-pentest": <VisuelAgent />,
  "esp32-handshake-wpa2": (
    <img src="/esp32-interface.webp" alt="" width={720} height={450} loading="lazy" className="visuel object-cover object-top" />
  ),
  "infra-ha-kiharo": <VisuelInfra />,
}
const choisis = Object.keys(VISUELS).flatMap((id) => PROJETS.filter((p) => p.id === id))

const Suite = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="text-link mt-3 text-foreground">
    {children} <ArrowRight aria-hidden="true" className="h-4 w-4" />
  </Link>
)

const Accueil = () => {
  useTitre()
  const ref = useRef<HTMLDivElement>(null)

  // Lumière douce sous la souris : purement décorative.
  useEffect(() => {
    const suivre = (e: PointerEvent) => {
      ref.current?.style.setProperty("--mx", `${e.clientX}px`)
      ref.current?.style.setProperty("--my", `${e.clientY}px`)
    }
    window.addEventListener("pointermove", suivre, { passive: true })
    return () => window.removeEventListener("pointermove", suivre)
  }, [])

  return (
    <>
      <HeroLoupe />
      <div ref={ref} className="relative">
        <div className="lumiere" aria-hidden="true" />
        <div className="container-page relative lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-20">
          <div className="pt-20 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-between lg:pb-14">
            <div>
              <p className="text-4xl font-bold leading-none tracking-tight [font-stretch:118%]">Mattéo Grech</p>
              <p className="mt-3 text-lg font-semibold">Cybersécurité et réseaux</p>
              <p className="mt-2 max-w-xs leading-relaxed text-muted-foreground">
                Je sécurise des réseaux, et j'apprends à les attaquer.
              </p>
              <RouteSections sections={SECTIONS} />
            </div>
            <div className="mt-4 flex gap-6 text-muted-foreground">
              <ExternalLink href={GITHUB_URL} className="text-link">GitHub</ExternalLink>
              <ExternalLink href={LINKEDIN_URL} className="text-link">LinkedIn</ExternalLink>
            </div>
          </div>

          <div className="space-y-20 pt-12 lg:space-y-28 lg:pt-20">
            <section id="profil" aria-label="Profil" className="scroll-mt-32 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                Je suis technicien réseau N2 en alternance chez <strong className="font-semibold text-foreground">Info.U</strong>,
                où je traite les incidents complexes d'une infrastructure de plus de 1&nbsp;500 points de vente. J'y suis
                passé du N1 au N2 en septembre 2026.
              </p>
              <p>
                Cette base réseau est mon point de départ. Mon objectif est la{" "}
                <strong className="font-semibold text-foreground">Red Team</strong> : je m'y prépare avec des CTF, un
                homelab et un agent IA de pentest que je développe moi-même.
              </p>
            </section>

            <section id="experience" aria-labelledby="titre-experience" className="scroll-mt-28">
              <h2 id="titre-experience" className="section-title mb-4">Expérience</h2>
              <ul className="lignes">
                {POSTES.map((p) => (
                  <Ligne
                    key={p.id}
                    to={`/experiences#${p.id}`}
                    repere={p.periode}
                    titre={`${p.titre}, ${p.entreprise}`}
                    texte={p.contexte}
                    tags={p.stack.slice(0, 5)}
                  />
                ))}
                <Ligne
                  to="/experiences#stages"
                  repere="2021 – 2024"
                  titre="Quatre stages en support informatique"
                  texte={`${STAGES.map((s) => s.entreprise).join(", ")}.`}
                />
              </ul>
              <Suite to="/experiences">Le parcours complet</Suite>
            </section>

            <section id="netsonar" aria-labelledby="titre-netsonar" className="scroll-mt-28">
              <h2 id="titre-netsonar" className="section-title">NetSonar, mon outil de cartographie réseau</h2>
              <p className="mb-8 mt-4 leading-relaxed text-muted-foreground">
                Réalisé pendant mon alternance chez Info.U. À partir des données LLDP, il génère pour chaque magasin un
                schéma navigable, switch par switch et port par port, sur un parc Juniper, Huawei, HP et Aruba.
              </p>
              <div className="rounded-xl bg-card p-6 sm:p-10">
                <div className="mx-auto max-w-lg"><SchemaNetSonar /></div>
              </div>
            </section>

            <section id="projets" aria-labelledby="titre-projets" className="scroll-mt-28">
              <h2 id="titre-projets" className="section-title mb-4">Projets</h2>
              <ul className="lignes">
                {choisis.map((p) => (
                  <Ligne
                    key={p.id}
                    to={`/projets#${p.id}`}
                    repere={VISUELS[p.id]}
                    titre={p.title}
                    texte={p.resume}
                    tags={p.stack.slice(0, 4)}
                    offensif={p.tags.includes("Offensif")}
                  />
                ))}
              </ul>
              <Suite to="/projets">Les {PROJETS.length} projets</Suite>
            </section>

            <section id="formation" aria-labelledby="titre-formation" className="scroll-mt-28">
              <h2 id="titre-formation" className="section-title mb-4">Formation</h2>
              <ul className="lignes">
                {FORMATION.map((f) => (
                  <Ligne key={f.titre} to="/experiences#formation" repere={f.periode} titre={f.titre} texte={f.statut} />
                ))}
              </ul>
            </section>

            <section id="contact" aria-labelledby="titre-contact" className="scroll-mt-28 lg:pb-12">
              <h2 id="titre-contact" className="section-title">Échangeons</h2>
              <p className="mt-2 text-muted-foreground">
                Une opportunité, une question sur un projet, un CTF à faire ensemble.
              </p>
              <a href={`mailto:${EMAIL}`} className="contact-mail">{EMAIL}</a>
              <div><Suite to="/contact">Tous les moyens de me joindre</Suite></div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}

export default Accueil
