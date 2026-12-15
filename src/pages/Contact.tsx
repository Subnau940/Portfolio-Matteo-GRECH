import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE } from "@/lib/links"

const autresCanaux = [
  { icon: Phone, label: "Téléphone", valeur: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", valeur: "Mattéo Grech", href: LINKEDIN_URL },
  { icon: Github, label: "GitHub", valeur: "Subnau940", href: GITHUB_URL },
]

type EtatCopie = "repos" | "copie" | "echec"
const libelleCopie: Record<EtatCopie, string> = {
  repos: "Copier l'adresse",
  copie: "Adresse copiée",
  echec: "Copie impossible",
}

function BoutonCopier({ texte }: { texte: string }) {
  const [etat, setEtat] = useState<EtatCopie>("repos")

  useEffect(() => {
    if (etat === "repos") return
    const t = setTimeout(() => setEtat("repos"), 2500)
    return () => clearTimeout(t)
  }, [etat])

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(texte)
      setEtat("copie")
    } catch {
      setEtat("echec")
    }
  }

  const Icon = etat === "copie" ? Check : Copy
  return (
    <button type="button" onClick={copier} className="btn-ghost">
      <Icon aria-hidden="true" className="h-4 w-4" />
      <span aria-live="polite">{libelleCopie[etat]}</span>
    </button>
  )
}

const Contact = () => (
  <div className="container-page pt-12 md:pt-20">
    <PageHeader
      title="Contact"
      intro="Pour une opportunité, une question sur un projet ou un échange technique : le plus simple est l'e-mail."
    />

    <section aria-labelledby="email" className="card p-6 md:p-8">
      <h2 id="email" className="mb-2 text-sm text-muted-foreground">E-mail</h2>
      <p className="break-all text-lg font-semibold text-foreground sm:text-2xl">{EMAIL}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={`mailto:${EMAIL}`} className="btn-primary">
          <Mail aria-hidden="true" className="h-4 w-4" /> Écrire un e-mail
        </a>
        <BoutonCopier texte={EMAIL} />
      </div>
    </section>

    <div className="mt-5 grid gap-5 md:grid-cols-3">
      {autresCanaux.map(({ icon: Icon, label, valeur, href }) => {
        const externe = href.startsWith("http")
        const Lien = externe ? ExternalLink : "a"
        return (
          <Lien key={label} href={href} className="card card-link flex items-center gap-4 rounded-xl p-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-primary">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block text-sm text-muted-foreground">{label}</span>
              <span className="block font-medium text-foreground">{valeur}</span>
            </span>
            {externe && <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" />}
          </Lien>
        )
      })}
    </div>

    <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
      <MapPin aria-hidden="true" className="h-4 w-4" /> Montpellier (34)
    </p>
  </div>
)

export default Contact
