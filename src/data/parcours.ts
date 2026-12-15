export interface Realisation {
  titre: string
  detail: string
  /** Affiche le schéma de principe de NetSonar à côté du texte. */
  schema?: boolean
}

export interface Poste {
  id: string
  titre: string
  entreprise: string
  contrat: string
  periode: string
  contexte: string
  missions: string[]
  realisations: Realisation[]
  stack: string[]
}

export const POSTES: Poste[] = [
  {
    id: "infou-n2",
    titre: "Technicien réseau N2",
    entreprise: "Info.U",
    contrat: "Alternance, Bachelor",
    periode: "Depuis sept. 2026",
    contexte:
      "Équipe Analyste Support Expert : prise en charge des incidents complexes escaladés par le N1, sur une infrastructure de plus de 1 500 points de vente.",
    missions: [
      "Diagnostic et résolution des incidents réseau complexes (switching, routage, SD-WAN, multi-FAI)",
      "Supervision des liens et des équipements, analyse des alertes",
      "Appui au N1 sur les cas bloquants",
    ],
    realisations: [
      {
        titre: "NetSonar",
        detail:
          "Outil interne de cartographie réseau : à partir des données LLDP de la base SQL Server, il génère pour chaque magasin un schéma navigable, switch par switch et port par port, sur un parc hétérogène (Juniper, Huawei, HP, Aruba).",
        schema: true,
      },
    ],
    stack: ["SD-WAN", "Cisco Meraki", "Cradlepoint", "Cato", "Fortinet", "Juniper", "Huawei", "Aruba", "SQL Server"],
  },
  {
    id: "infou-n1",
    titre: "Technicien helpdesk réseau N1",
    entreprise: "Info.U",
    contrat: "Alternance, BTS SIO SISR",
    periode: "2024 – 2026",
    contexte: "Hotline réseau d'un prestataire d'infrastructure pour la grande distribution.",
    missions: [
      "Prise en charge et résolution des incidents réseau et encaissement, escalade au N2",
      "Supervision 4G, Wi-Fi, VPN et liens de secours, ticketing ServiceNow",
    ],
    realisations: [
      {
        titre: "Supervision du déploiement SD-WAN",
        detail:
          "Suivi hebdomadaire des alertes Wi-Fi Cisco Meraki et routeurs 4G sur environ 1 500 points de vente : tri des faux positifs, retours d'expérience et synthèse pour l'équipe N2.",
      },
      {
        titre: "Documentation support",
        detail:
          "Procédures pour la hotline dans la base de connaissances ServiceNow, et guides simplifiés avec tutoriels vidéo pour les magasins.",
      },
    ],
    stack: ["ServiceNow", "Cisco Meraki", "4G", "VPN", "Fortinet"],
  },
]

export const STAGES = [
  { entreprise: "Maintronic", titre: "Technicien support SAV", annee: "2024", detail: "Déploiement de postes, diagnostic et réparation" },
  { entreprise: "CNRS", titre: "Technicien support IT", annee: "2023", detail: "Tickets GLPI, Active Directory / GPO, parc multi-OS" },
  { entreprise: "Dell Technologies", titre: "Technicien support IT", annee: "2022", detail: "Support utilisateurs, maintenance du parc" },
  { entreprise: "SPIE Informatique", titre: "Technicien support N1", annee: "2021", detail: "Tickets, configuration de postes Windows" },
]

export const FORMATION = [
  {
    periode: "Depuis 2026",
    titre: "Bachelor Cybersécurité et Administrateur Réseaux",
    detail: "My Digital School Montpellier, titre RNCP37680, en alternance",
    statut: "En cours",
  },
  {
    periode: "2024 – 2026",
    titre: "BTS SIO option SISR",
    detail: "My Digital School / ESICAD Montpellier, en alternance",
    statut: "Obtenu",
  },
  {
    periode: "2021 – 2024",
    titre: "Bac Pro Systèmes Numériques",
    detail: "Lycée Saint-Joseph Pierre Rouge, Montpellier",
    statut: "Obtenu, mention bien",
  },
]

export const CERTIFICATIONS = [
  { titre: "MOOC SecNumAcadémie", organisme: "ANSSI", href: "/Certification-MOOC.pdf" },
  {
    titre: "Introduction to Cybersecurity",
    organisme: "Cisco Networking Academy",
    href: "https://www.credly.com/badges/0fd07c77-dd32-4272-b926-6d0701af5bfb/linked_in_profile",
  },
  {
    titre: "Networking Basics",
    organisme: "Cisco Networking Academy",
    href: "https://www.credly.com/badges/cc048eb5-4475-4088-ab6d-519bd37ff1f3/public_url",
  },
  { titre: "ISC2 Certified in Cybersecurity (CC)", organisme: "ISC2, en préparation", href: null },
]

export interface Etape {
  date: string
  lieu: string
  role: string
  ancre: string
  etat: "fait" | "actuel" | "objectif"
}

/** Étapes de la route affichée sur l'accueil, de la plus ancienne à l'objectif. */
export const ROUTE: Etape[] = [
  { date: "2021", lieu: "SPIE", role: "Stage, support N1", ancre: "stages", etat: "fait" },
  { date: "2022", lieu: "Dell", role: "Stage, support IT", ancre: "stages", etat: "fait" },
  { date: "2023", lieu: "CNRS", role: "Stage, support IT", ancre: "stages", etat: "fait" },
  { date: "2024", lieu: "Maintronic", role: "Stage, support SAV", ancre: "stages", etat: "fait" },
  { date: "2024 – 2026", lieu: "Info.U", role: "Helpdesk réseau N1", ancre: "infou-n1", etat: "fait" },
  { date: "Aujourd'hui", lieu: "Info.U", role: "Technicien réseau N2", ancre: "infou-n2", etat: "actuel" },
  { date: "Objectif", lieu: "Red Team", role: "Via le Bachelor Cybersécurité", ancre: "formation", etat: "objectif" },
]
