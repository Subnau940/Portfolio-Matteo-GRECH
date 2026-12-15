import { ExternalLink } from "@/components/ExternalLink"
import { DOCS_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/links"

const liens = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Base de connaissances", href: DOCS_URL },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="container-page flex flex-col gap-2 py-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">© {new Date().getFullYear()} Mattéo Grech</p>
        <nav aria-label="Liens externes" className="flex flex-wrap gap-x-6">
          {liens.map(({ label, href }) => (
            <ExternalLink key={href} href={href} className="text-link">{label}</ExternalLink>
          ))}
        </nav>
      </div>
    </footer>
  )
}
