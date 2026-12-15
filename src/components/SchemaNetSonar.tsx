const ACCES = [
  { x: 5, xPort: 75, ancrage: "end", nom: "Accès 1", port: 3, actifs: [0, 1, 2, 4] },
  { x: 215, xPort: 305, ancrage: "start", nom: "Accès 2", port: 7, actifs: [0, 2, 3] },
] as const

interface PortsProps {
  x: number
  y: number
  total: number
  actifs: readonly number[]
  liens?: readonly number[]
}

function Ports({ x, y, total, actifs, liens = [] }: PortsProps) {
  const couleur = (i: number) =>
    liens.includes(i) ? "fill-accent" : actifs.includes(i) ? "fill-accent/40" : "fill-muted-foreground/25"
  return (
    <>
      {Array.from({ length: total }, (_, i) => (
        <rect key={i} x={x + i * 20} y={y} width={14} height={12} rx={2} className={couleur(i)} />
      ))}
    </>
  )
}

/** Schéma de principe : données fictives, aucun équipement réel n'est représenté. */
export function SchemaNetSonar() {
  return (
    <figure>
      <svg
        viewBox="0 0 380 262"
        role="img"
        aria-label="Schéma de principe : un switch cœur relié par les ports 3 et 7 à deux switchs d'accès"
        className="w-full"
      >
        <path d="M150 76 V128 H85 V180" className="fill-none stroke-accent" strokeWidth={2} />
        <path d="M230 76 V128 H295 V180" className="fill-none stroke-accent" strokeWidth={2} />

        <rect x={85} y={20} width={210} height={70} rx={6} className="fill-background stroke-border" />
        <path d="M150 76 V90 M230 76 V90" className="stroke-accent" strokeWidth={2} />
        <text x={103} y={48} className="fill-foreground text-[18px] font-semibold">Switch cœur</text>
        <Ports x={103} y={64} total={9} actifs={[0, 1, 4, 8]} liens={[2, 6]} />

        {ACCES.map((s) => (
          <g key={s.nom}>
            <text x={s.xPort} y={160} textAnchor={s.ancrage} className="fill-muted-foreground text-[17px]">
              port {s.port}
            </text>
            <rect x={s.x} y={180} width={160} height={70} rx={6} className="fill-background stroke-border" />
            <text x={s.x + 18} y={208} className="fill-foreground text-[18px] font-semibold">{s.nom}</text>
            <Ports x={s.x + 18} y={224} total={6} actifs={s.actifs} />
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-muted-foreground">Schéma de principe, données fictives.</figcaption>
    </figure>
  )
}
