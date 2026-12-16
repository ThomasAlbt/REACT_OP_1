import { Link } from "react-router"

const Header = () => {
  return (
    <header className="header">
      <Link className="logo" to="/" aria-label="Kasa, accueil">
        Kasa
      </Link>
      <nav className="nav" aria-label="Navigation principale">
        <Link to="/">Accueil</Link>
        <Link to="/About">A propos</Link>
      </nav>
    </header>
  )
}

export default Header