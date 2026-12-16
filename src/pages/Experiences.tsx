import { ArrowUpRight, Download } from "lucide-react"
import { ExternalLink } from "@/components/ExternalLink"
import { ListePuces, ListeTags } from "@/components/Listes"
import { PageHeader } from "@/components/PageHeader"
import { RouteParcours } from "@/components/RouteParcours"
import { SchemaNetSonar } from "@/components/SchemaNetSonar"
import { CERTIFICATIONS, FORMATION, POSTES, STAGES } from "@/data/parcours"
import { CV_URL } from "@/lib/links"

const Experiences = () => (
  <div className="container-page pt-12 md:pt-20">
    <PageHeader
      title="Parcours"
      intro="Deux ans d'alternance sur la même infrastructure, de la hotline N1 au support expert N2, et une formation tournée vers la cybersécurité."
    >
      <a href={CV_URL} download className="btn-ghost">
        <Download aria-hidden="true" className="h-4 w-4" /> Télécharger le CV
      </a>
    </PageHeader>

    <nav aria-label="Étapes du parcours" className="mb-16 md:mb-20">
      <RouteParcours />
    </nav>

    <section aria-labelledby="alternance">
      <h2 id="alternance" className="sr-only">Alternance</h2>
      {POSTES.map((p) => (
        <article
          key={p.id}
          id={p.id}
          className="grid scroll-mt-16 gap-6 border-t border-border py-10 md:py-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14"
        >
          <div className="h-fit lg:sticky lg:top-28">
            <p className="font-semibold text-accent">{p.periode}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{p.titre}</h3>
            <p className="mt-3">{p.entreprise}</p>
            <p className="text-sm text-muted-foreground">{p.contrat}</p>
          </div>

          <div>
            <p className="max-w-2xl text-lg leading-relaxed">{p.contexte}</p>
            <ListePuces items={p.missions} className="mt-6 max-w-2xl" />

            <div className={`mt-8 grid gap-5 ${p.realisations.length > 1 ? "md:grid-cols-2" : ""}`}>
              {p.realisations.map((r) => (
                <div
                  key={r.titre}
                  className={`rounded-xl bg-card p-6 ${r.schema ? "grid items-center gap-8 md:grid-cols-2 md:p-8" : ""}`}
                >
                  <div>
                    <h4 className="text-lg font-semibold">{r.titre}</h4>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{r.detail}</p>
                  </div>
                  {r.schema && <SchemaNetSonar />}
                </div>
              ))}
            </div>

            <ListeTags items={p.stack} className="mt-6" />
          </div>
        </article>
      ))}
    </section>

    <section id="stages" aria-labelledby="titre-stages" className="scroll-mt-16 border-t border-border py-10 md:py-14">
      <h2 id="titre-stages" className="section-title mb-4">Stages</h2>
      <ul className="divide-y divide-border">
        {STAGES.map((s) => (
          <li key={s.entreprise} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[8rem_1fr_1fr_1.5fr] md:items-baseline">
            <span className="font-semibold text-accent">{s.annee}</span>
            <h3 className="font-semibold">{s.entreprise}</h3>
            <p>{s.titre}</p>
            <p className="text-sm text-muted-foreground">{s.detail}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        Également des jobs d'été en logistique en 2023 : GLS (agent de quai) et E.Leclerc Drive (préparation de commandes).
      </p>
    </section>

    <section id="formation" aria-labelledby="titre-formation" className="scroll-mt-16 border-t border-border py-10 md:py-14">
      <h2 id="titre-formation" className="section-title mb-4">Formation</h2>
      <ul className="divide-y divide-border">
        {FORMATION.map((f) => (
          <li key={f.titre} className="grid gap-x-6 gap-y-1 py-5 md:grid-cols-[8rem_1fr_auto] md:items-baseline">
            <span className="font-semibold text-accent">{f.periode}</span>
            <div>
              <h3 className="text-lg font-semibold">{f.titre}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.detail}</p>
            </div>
            <span className="text-sm">{f.statut}</span>
          </li>
        ))}
      </ul>
    </section>

    <section aria-labelledby="titre-certifications" className="border-t border-border pt-10 md:pt-14">
      <h2 id="titre-certifications" className="section-title mb-6">Certifications</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {CERTIFICATIONS.map((c) => {
          const contenu = (
            <>
              <div>
                <h3 className="font-semibold">{c.titre}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{c.organisme}</p>
              </div>
              {c.href && <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />}
            </>
          )
          const classe = "flex items-center justify-between gap-4 rounded-xl p-5"
          return c.href ? (
            <ExternalLink key={c.titre} href={c.href} className={`card card-link ${classe}`}>{contenu}</ExternalLink>
          ) : (
            <div key={c.titre} className={`border border-dashed border-border ${classe}`}>{contenu}</div>
          )
        })}
      </div>
    </section>
  </div>
)

export default Experiences
