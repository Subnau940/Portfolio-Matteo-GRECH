import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { RouteFocus } from "@/components/RouteFocus"
import Accueil from "./pages/Accueil"
import APropos from "./pages/APropos"
import Contact from "./pages/Contact"
import Experiences from "./pages/Experiences"
import NotFound from "./pages/NotFound"
import Projets from "./pages/Projets"

const App = () => (
  <BrowserRouter>
    <RouteFocus />
    <a
      href="#contenu"
      className="btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:px-5 focus:py-2.5"
    >
      Aller au contenu
    </a>
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="contenu" tabIndex={-1} className="flex-1">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
          {/* Anciennes pages retirées : on renvoie vers la page la plus proche */}
          <Route path="/veille" element={<Navigate to="/apropos" replace />} />
          <Route path="/tableau-e5" element={<Navigate to="/projets" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </BrowserRouter>
)

export default App
