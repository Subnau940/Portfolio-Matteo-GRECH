import { useEffect, useRef, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { ExternalLink } from "@/components/ExternalLink"
import { DOCS_URL } from "@/lib/links"

const navItems = [
  { title: "Parcours", url: "/experiences" },
  { title: "Projets", url: "/projets" },
  { title: "À propos", url: "/apropos" },
]

const lienBase = "inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium transition-colors duration-200"

const lienBureau = ({ isActive }: { isActive: boolean }) =>
  `${lienBase} rounded-none border-b-2 ${
    isActive ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
  }`

const lienMobile = ({ isActive }: { isActive: boolean }) =>
  `${lienBase} text-base ${isActive ? "bg-muted text-foreground" : "text-muted-foreground"}`

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const boutonRef = useRef<HTMLButtonElement>(null)
  const fermer = () => setMenuOpen(false)

  // Menu mobile : se ferme avec Échap (le focus revient au bouton) ou en touchant à côté.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenuOpen(false)
      boutonRef.current?.focus()
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex min-h-11 items-center gap-3" onClick={fermer}>
          <img src="/logo-96.webp" alt="" width={32} height={32} className="rounded-md" />
          <span className="font-semibold">
            Mattéo Grech
            <span className="sr-only"> (accueil)</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.url} to={item.url} className={lienBureau}>{item.title}</NavLink>
          ))}
          <ExternalLink href={DOCS_URL} className={lienBureau({ isActive: false })}>
            Base de connaissances
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </ExternalLink>
          <Link to="/contact" className="btn-primary ml-3 px-4 text-sm">Contact</Link>
        </nav>

        <button
          ref={boutonRef}
          type="button"
          className="-mr-3 flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground md:hidden"
          onClick={() => setMenuOpen((ouvert) => !ouvert)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        hidden={!menuOpen}
        className={`${menuOpen ? "flex" : ""} container-page flex-col gap-1 border-t border-border py-4 md:hidden`}
      >
        {navItems.map((item) => (
          <NavLink key={item.url} to={item.url} onClick={fermer} className={lienMobile}>{item.title}</NavLink>
        ))}
        <ExternalLink href={DOCS_URL} onClick={fermer} className={lienMobile({ isActive: false })}>
          Base de connaissances
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </ExternalLink>
        <Link to="/contact" onClick={fermer} className="btn-primary mt-2">Contact</Link>
      </nav>
    </header>
  )
}
