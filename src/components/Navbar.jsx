import { Link } from "react-router-dom";
import "./Navbar.css";

export const Navbar = () => {
  return (
    <nav>
      <Link to="/" className="nav">Accueil</Link>
      <Link to="/etudiants" className="nav-left">Étudiants</Link>
      <Link to="/contact" className="nav-right">Contact</Link>
    </nav>
  );
};