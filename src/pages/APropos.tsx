import { ArrowUpRight, Download } from "lucide-react"
import { ExternalLink } from "@/components/ExternalLink"
import { ListePuces } from "@/components/Listes"
import { PageHeader } from "@/components/PageHeader"
import { CV_URL, DOCS_URL } from "@/lib/links"

const competences = [
  {
    titre: "Offensif",
    items: ["Pentest en lab : Kali, nmap, Metasploit", "CTF : cryptographie, web, forensic, reverse", "Élévation de privilèges Linux (GTFOBins)"],
  },
  {
    titre: "Défensif",
    items: ["SIEM/XDR Wazuh, Active Response", "IDS/IPS Snort", "Durcissement CIS, tiering Active Directory"],
  },
  {
    titre: "Réseau",
    items: ["VLAN, ACL, NAT/PAT, VPN", "SD-WAN et multi-FAI en production", "Pare-feu Fortinet, pfSense, OPNsense, haute dispo CARP"],
  },
  {
    titre: "Systèmes",
    items: ["Active Directory, GPO, Windows Server", "Linux en ligne de commande", "Virtualisation Proxmox et VMware"],
  },
  {
    titre: "Supervision",
    items: ["Zabbix", "Wazuh", "ServiceNow, GLPI"],
  },
  {
    titre: "Dev & IA",
    items: ["Python, Bash", "LLM locaux : Ollama, llama.cpp, agents", "React, Git, GitHub Actions"],
  },
]

const APropos = () => {
  return (
    <div className="container-page pt-12 md:pt-20">
      <PageHeader title="À propos" />

      {/* Profil */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="space-y-4 text-muted-foreground md:col-span-2 md:text-lg md:leading-relaxed leading-relaxed">
          <p>
            Je suis technicien réseau N2 en alternance chez Info.U, où je traite les incidents complexes d'une
            infrastructure de plus de 1 500 points de vente. J'y suis passé du N1 au N2 en septembre 2026, en même temps
            que j'ai démarré le Bachelor Cybersécurité et Administrateur Réseaux, après avoir obtenu mon BTS SIO SISR.
          </p>
          <p>
            Cette base réseau est mon point de départ. Mon objectif est la <span className="text-foreground">Red Team</span> :
            je m'y prépare avec des CTF, un homelab et un agent IA de pentest que je développe moi-même, et je documente
            tout sur ma base de connaissances.
          </p>
        </div>
        <div className="card p-6 h-fit">
          <h2 className="mb-2 text-lg font-semibold">CV</h2>
          <p className="text-sm text-muted-foreground mb-4">Le CV à jour, en une page.</p>
          <a href={CV_URL} download className="btn-primary w-full text-sm">
            <Download aria-hidden="true" className="h-4 w-4" /> Télécharger le CV
          </a>
        </div>
      </section>

      {/* Compétences */}
      <section className="mb-16">
        <h2 className="section-title mb-6">Compétences</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {competences.map((c) => (
            <div key={c.titre} className="border-t border-border pt-5">
              <h3 className="mb-3 text-lg font-semibold">{c.titre}</h3>
              <ListePuces items={c.items} />
            </div>
          ))}
        </div>
      </section>

      {/* Veille + intérêts */}
      <section className="grid md:grid-cols-2 gap-5">
        <div className="card p-6">
          <h2 className="mb-3 text-lg font-semibold">Veille</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Je suis les publications de l'ANSSI et du CERT-FR, les mises à jour de MITRE ATT&amp;CK et les nouvelles
            vulnérabilités critiques, centralisées dans Feedly. Ce que j'en retiens en pratique finit dans mes notes
            et mes writeups.
          </p>
          <ExternalLink href={DOCS_URL} className="text-link mt-2">
            Base de connaissances <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </ExternalLink>
        </div>
        <div className="card p-6">
          <h2 className="mb-3 text-lg font-semibold">En dehors</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Moto, boxe anglaise, cosmologie. Et l'électronique : ESP32, Bluetooth Low Energy, détection de présence par
            le Wi-Fi.
          </p>
        </div>
      </section>
    </div>
  )
}

export default APropos
