import { useLocation, useSearchParams } from "react-router-dom"
import { ArrowUpRight, BookOpen, ChevronDown, Code2, FileText, Globe } from "lucide-react"
import { ExternalLink } from "@/components/ExternalLink"
import { ListePuces, ListeTags } from "@/components/Listes"
import { PageHeader } from "@/components/PageHeader"
import { StatutBadge } from "@/components/StatutBadge"
import { YouTubeFacade } from "@/components/YouTubeFacade"
import { PROJETS, SECTIONS, TAGS, type Lien, type Projet, type Tag } from "@/data/projets"

const lienIcon = { doc: BookOpen, code: Code2, site: Globe, pdf: FileText }

/** `contexte` complète le libellé pour les lecteurs d'écran : « Documentation : Homelab ». */
function LienProjet({ lien, contexte }: { lien: Lien; contexte: string }) {
  const Icon = lienIcon[lien.kind]
  const contenu = (
    <>
      <Icon aria-hidden="true" className="h-4 w-4 text-primary" />
      {lien.label}
      <span className="sr-only"> : {contexte}</span>
    </>
  )
  if (!lien.href.startsWith("http")) {
    return <a href={lien.href} className="text-link">{contenu}</a>
  }
  return (
    <ExternalLink href={lien.href} className="text-link">
      {contenu}
      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />
    </ExternalLink>
  )
}

/** L'essentiel se lit d'un coup d'œil ; les détails techniques s'ouvrent à la demande. */
function LigneProjet({ projet, ouvert }: { projet: Projet; ouvert: boolean }) {
  const { youtubeId, sousProjets, points, liens } = projet
  return (
    <article
      id={projet.id}
      data-offensif={projet.tags.includes("Offensif") || undefined}
      className="grid scroll-mt-20 gap-x-10 gap-y-3 border-t border-border py-8 md:grid-cols-[9rem_minmax(0,1fr)]"
    >
      <div className="md:pt-1"><StatutBadge statut={projet.statut} annee={projet.annee} /></div>
      <div className="max-w-3xl">
        <h3 className="text-xl font-semibold">{projet.title}</h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{projet.resume}</p>
        <ListeTags items={projet.stack} className="mt-4" />

        {(youtubeId || sousProjets || points.length > 0) && (
          <details open={ouvert} className="group mt-3">
            <summary className="text-link cursor-pointer list-none rounded-md [&::-webkit-details-marker]:hidden">
              <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open:rotate-180" />
              {sousProjets ? `Les ${sousProjets.length} projets` : "Détails techniques"}
              <span className="sr-only"> : {projet.title}</span>
            </summary>
            <div className="space-y-6 pb-3 pt-2">
              {points.length > 0 && <ListePuces items={points} />}
              {youtubeId && <YouTubeFacade id={youtubeId} title={`${projet.title} — trailer`} />}
              {sousProjets && (
                <ul className="space-y-5">
                  {sousProjets.map((sp) => (
                    <li key={sp.title}>
                      <h4 className="font-semibold">{sp.title}</h4>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted-foreground">{sp.detail}</p>
                      {sp.lien && <LienProjet lien={sp.lien} contexte={sp.title} />}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        )}

        {liens.length > 0 && (
          <div className="flex flex-wrap gap-x-6">
            {liens.map((l) => (
              <LienProjet key={l.href} lien={l} contexte={projet.title} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

const FILTRES: { tag: Tag | null; label: string; total: number }[] = [
  { tag: null, label: "Tout", total: PROJETS.length },
  ...TAGS.map((tag) => ({ tag, label: tag, total: PROJETS.filter((p) => p.tags.includes(tag)).length })),
]

const Projets = () => {
  // Le filtre vit dans l'URL (/projets?theme=Offensif) : partageable et conservé au rechargement.
  const { hash } = useLocation()
  const [params, setParams] = useSearchParams()
  const filtre = TAGS.find((t) => t === params.get("theme")) ?? null
  const visibles = filtre ? PROJETS.filter((p) => p.tags.includes(filtre)) : PROJETS

  return (
    <div className="container-page pt-12 md:pt-20">
      <PageHeader
        title="Projets"
        intro="Ce que j'ai construit, testé et documenté. Chaque projet renvoie vers sa documentation complète sur la base de connaissances."
      />

      <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filtrer par thème">
        {FILTRES.map(({ tag, label, total }) => {
          const actif = filtre === tag
          return (
            <button
              key={label}
              type="button"
              onClick={() => setParams(tag && !actif ? { theme: tag } : {}, { replace: true })}
              aria-pressed={actif}
              className={`inline-flex min-h-11 items-center gap-2 border px-3.5 text-sm transition-colors ${
                actif
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
              <span aria-hidden="true" className={actif ? "text-primary" : undefined}>{total}</span>
            </button>
          )
        })}
      </div>
      <p role="status" className="sr-only">
        {visibles.length > 1 ? `${visibles.length} projets affichés` : `${visibles.length} projet affiché`}
      </p>

      <div className="space-y-16">
        {SECTIONS.map((section) => {
          const projets = visibles.filter((p) => p.contexte === section.id)
          if (projets.length === 0) return null
          return (
            <section key={section.id} aria-labelledby={`section-${section.id}`}>
              <h2 id={`section-${section.id}`} className="section-title">{section.titre}</h2>
              <p className="mb-6 mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">{section.intro}</p>
              {projets.map((projet) => (
                <LigneProjet key={projet.id} projet={projet} ouvert={hash === `#${projet.id}`} />
              ))}
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default Projets
