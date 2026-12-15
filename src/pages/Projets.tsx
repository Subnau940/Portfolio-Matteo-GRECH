import { useSearchParams } from "react-router-dom"
import { ArrowUpRight, BookOpen, Code2, FileText, Globe } from "lucide-react"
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

const estRiche = (p: Projet) => Boolean(p.youtubeId || p.sousProjets)

/** Grille à deux colonnes sans trou : une carte qui resterait seule sur sa ligne prend toute la largeur. */
function repartir(projets: Projet[]) {
  let colonne = 0
  return projets.map((projet, i) => {
    const suivant = projets[i + 1]
    const large = estRiche(projet) || (colonne === 0 && (!suivant || estRiche(suivant)))
    colonne = large ? 0 : 1 - colonne
    return { projet, large }
  })
}

function CarteProjet({ projet, large }: { projet: Projet; large: boolean }) {
  const { youtubeId, sousProjets, points, liens } = projet
  return (
    <article id={projet.id} className={`card flex scroll-mt-24 flex-col p-5 target:border-primary/60 sm:p-6 ${large ? "lg:col-span-2" : ""}`}>
      <div className="mb-3 flex flex-col-reverse gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold text-foreground">{projet.title}</h3>
        <StatutBadge statut={projet.statut} annee={projet.annee} />
      </div>

      <p className="max-w-3xl leading-relaxed">{projet.resume}</p>

      {(youtubeId || points.length > 0) && (
        <div className={`mt-5 ${youtubeId ? "grid gap-6 lg:grid-cols-2" : ""}`}>
          {youtubeId && <YouTubeFacade id={youtubeId} title={`${projet.title} — trailer`} />}
          {points.length > 0 && <ListePuces items={points} />}
        </div>
      )}

      {sousProjets && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {sousProjets.map((sp, i) => (
            <div
              key={sp.title}
              className={`flex flex-col rounded-lg border border-border bg-background/40 p-4 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <h4 className="mb-1 text-sm font-semibold text-foreground">{sp.title}</h4>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{sp.detail}</p>
              {sp.lien && (
                <div className="mt-1">
                  <LienProjet lien={sp.lien} contexte={sp.title} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto pt-5">
        <ListeTags items={projet.stack} />
        {liens.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-6 border-t border-border pt-2">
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
              <div className="grid gap-5 lg:grid-cols-2">
                {repartir(projets).map(({ projet, large }) => (
                  <CarteProjet key={projet.id} projet={projet} large={large} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default Projets
