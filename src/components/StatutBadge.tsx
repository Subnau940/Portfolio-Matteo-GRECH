import type { Statut } from "@/data/projets"

export function StatutBadge({ statut, annee }: { statut: Statut; annee: string }) {
  const enCours = statut === "En cours"
  return (
    <p className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm text-muted-foreground">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${enCours ? "bg-accent" : "bg-muted-foreground"}`}
      />
      <span className={enCours ? "text-foreground" : undefined}>{statut}</span>
      <span>{annee}</span>
    </p>
  )
}
