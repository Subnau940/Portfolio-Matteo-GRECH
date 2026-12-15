import { Link } from "react-router-dom"
import { useTitre } from "@/hooks/useTitre"

const NotFound = () => {
  useTitre("Page introuvable")
  return (
  <div className="container-page py-32">
    <h1 className="titre-page">Cette page n'existe pas.</h1>
    <p className="mt-3 text-muted-foreground">L'adresse a peut-être changé, ou le lien est incomplet.</p>
    <Link to="/" className="btn-primary mt-8">Retour à l'accueil</Link>
  </div>
  )
}

export default NotFound
