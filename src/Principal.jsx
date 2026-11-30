import { Routes, Route, Link } from "react-router-dom";
import Inicio from "./pages/Inicio";
import CarruselPage from "./pages/CarruselPage";
import GaleriaPage from "./pages/GaleriaPage";
import EstadosPage from "./pages/EstadosPage";
import LibrePage from "./pages/LibrePage";

function Principal() {
  return (
    <div className="padre">
      <header className="c1 uno p-3 rounded">
        <h1>🎄 Especial de Navidad en React</h1>
        <p className="mb-0">Sitio navideño con Reactstrap, React Router y CSS Grid</p>
      </header>

      <nav className="c2">
        <ul>
          <li>
            <Link to="/">1. Inicio</Link>
          </li>
          <li>
            <Link to="/carrusel">2. Carrusel</Link>
          </li>
          <li>
            <Link to="/galeria">3. Galería</Link>
          </li>
          <li>
            <Link to="/estados">4. Estados</Link>
          </li>
          <li>
            <Link to="/libre">5. Tradiciones</Link>
          </li>
        </ul>
      </nav>

      <main className="c3 border rounded">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/carrusel" element={<CarruselPage />} />
          <Route path="/galeria" element={<GaleriaPage />} />
          <Route path="/estados" element={<EstadosPage />} />
          <Route path="/libre" element={<LibrePage />} />
        </Routes>
      </main>

      <aside className="c4 tres rounded">
        <h4>Redes Sociales</h4>
        <div className="d-grid gap-2 mt-3">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light btn-sm"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light btn-sm"
          >
            Facebook
          </a>
          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-light btn-sm"
          >
            TikTok
          </a>
        </div>
      </aside>

      <footer className="c5 dos rounded">
        <strong>Adonay Ian Sullcata Velasco</strong> — Proyecto Navideño React
      </footer>
    </div>
  );
}

export default Principal;