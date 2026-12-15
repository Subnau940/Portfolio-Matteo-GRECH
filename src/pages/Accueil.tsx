import { ArrowRight, Download } from "lucide-react"
import { Link } from "react-router-dom"
import { ListeTags } from "@/components/Listes"
import { RouteParcours } from "@/components/RouteParcours"
import { SchemaNetSonar } from "@/components/SchemaNetSonar"
import { StatutBadge } from "@/components/StatutBadge"
import { PROJETS } from "@/data/projets"
import { useTitre } from "@/hooks/useTitre"
import { CV_URL } from "@/lib/links"

const PRINCIPAL = "agent-ia-pentest"
const SECONDAIRES = ["infra-ha-kiharo", "writeups-ctf"]
const principaux = PROJETS.filter((p) => p.id === PRINCIPAL)
const secondaires = PROJETS.filter((p) => SECONDAIRES.includes(p.id))

const volets = [
  {
    titre: "Réseaux",
    couleur: "border-accent",
    lignes: [
      { nom: "En production", detail: "SD-WAN, multi-FAI, switching multi-constructeurs" },
      { nom: "Cloisonner", detail: "VLAN, ACL, VPN, pare-feu Fortinet, pfSense et OPNsense" },
      { nom: "Fiabiliser", detail: "HSRP, STP, LACP, clusters CARP, supervision Zabbix" },
    ],
  },
  {
    titre: "Cybersécurité",
    couleur: "border-primary",
    lignes: [
      { nom: "Attaquer", detail: "Pentest en lab avec Kali, nmap et Metasploit, CTF web, crypto, forensic et reverse" },
      { nom: "Défendre", detail: "SIEM/XDR Wazuh, IDS/IPS Snort, tiering Active Directory" },
      { nom: "Automatiser", detail: "Agents Python et LLM exécutés en local" },
    ],
  },
]

const Accueil = () => {
  useTitre()
  return (
    <div className="container-page">
      {/* Hero : la promesse, puis le parcours qui la prouve */}
      <section className="pt-12 md:pt-20">
        <h1 className="titre-hero">
          <span className="block">Je sécurise des réseaux. </span>
          <span className="block">
            J'apprends à les <span className="text-primary">attaquer</span>.
          </span>
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">Mattéo Grech, profil cybersécurité et réseaux.</strong>{" "}
            Technicien réseau N2 en alternance chez Info.U, sur une infrastructure de plus de 1 500 sites, et étudiant
            en Bachelor Cybersécurité à Montpellier.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/experiences" className="btn-primary whitespace-nowrap">
              Voir mon parcours <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a href={CV_URL} download className="btn-ghost whitespace-nowrap">
              <Download aria-hidden="true" className="h-4 w-4" /> Télécharger le CV
            </a>
          </div>
        </div>
        <nav aria-label="Étapes du parcours" className="mt-14 md:mt-20">
          <RouteParcours />
        </nav>
      </section>

      {/* Réalisation phare du poste actuel */}
      <section aria-labelledby="netsonar" className="mt-24 md:mt-32">
        <div className="grid items-center gap-10 rounded-xl bg-card p-6 sm:p-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="netsonar" className="section-title">NetSonar, mon outil de cartographie réseau</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Réalisé pendant mon alternance chez Info.U. À partir des données LLDP, il génère pour chaque magasin un
              schéma navigable, switch par switch et port par port, sur un parc Juniper, Huawei, HP et Aruba.
            </p>
            <Link to="/experiences#infou-n2" className="text-link mt-4 text-foreground">
              Mon poste en détail <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <SchemaNetSonar />
        </div>
      </section>

      {/* Les deux volets du profil */}
      <section aria-labelledby="competences" className="mt-24 md:mt-32">
        <h2 id="competences" className="section-title">Un profil, deux terrains</h2>
        <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-14">
          {volets.map((v) => (
            <div key={v.titre}>
              <h3 className={`border-b-2 pb-3 text-lg font-semibold ${v.couleur}`}>{v.titre}</h3>
              <dl className="divide-y divide-border">
                {v.lignes.map((l) => (
                  <div key={l.nom} className="grid gap-1 py-4 lg:grid-cols-[8.5rem_1fr] lg:gap-4">
                    <dt className="font-medium">{l.nom}</dt>
                    <dd className="leading-relaxed text-muted-foreground">{l.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Projets */}
      <section aria-labelledby="projets-choisis" className="mt-24 md:mt-32">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="projets-choisis" className="section-title">Projets choisis</h2>
          <Link to="/projets" className="text-link text-muted-foreground">
            Les {PROJETS.length} projets <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {principaux.map((p) => (
            <Link key={p.id} to={`/projets#${p.id}`} className="card card-link group flex flex-col p-6 sm:p-8 lg:row-span-2">
              <StatutBadge statut={p.statut} annee={p.annee} />
              <h3 className="mt-4 text-2xl font-semibold tracking-tight group-hover:text-primary md:text-3xl">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.resume}</p>
              <ul className="my-8 divide-y divide-border border-y border-border text-sm leading-relaxed">
                {p.points.map((point) => (
                  <li key={point} className="py-3">{point}</li>
                ))}
              </ul>
              <ListeTags items={p.stack} className="mt-auto" />
            </Link>
          ))}
          {secondaires.map((p) => (
            <Link key={p.id} to={`/projets#${p.id}`} className="card card-link group flex flex-col p-6">
              <StatutBadge statut={p.statut} annee={p.annee} />
              <h3 className="mt-3 text-lg font-semibold group-hover:text-primary">{p.title}</h3>
              <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">{p.resume}</p>
              <ListeTags items={p.stack} className="mt-auto" />
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mt-24 flex flex-col gap-6 border-t border-border pt-12 md:mt-32 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="section-title">Échangeons</h2>
          <p className="mt-2 text-muted-foreground">
            Une opportunité, une question sur un projet, un CTF à faire ensemble.
          </p>
        </div>
        <Link to="/contact" className="btn-primary whitespace-nowrap">Me contacter</Link>
      </section>
    </div>
  )
}

export default Accueil
