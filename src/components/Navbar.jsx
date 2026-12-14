import { Link, NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-titre">
        FanBase
      </Link>
      <div className="navbar-liens">
        {/* end : "Accueil" n'est actif que sur "/" exactement */}
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/characters">Personnages</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
