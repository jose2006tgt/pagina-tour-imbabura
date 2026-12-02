import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Encabezado() {
  return (
    <header>
      <nav className="navbar navbar-expand-md container" aria-label="Navegación principal">
        <Link className="brand" to="/">Senderos <span>Imbabura</span></Link>
        <div className="navbar-nav ms-auto">
          <NavLink className="nav-link" to="/">Inicio</NavLink>
          <NavLink className="nav-link" to="/tours">Explorar tours</NavLink>
          <NavLink className="nav-link" to="/nuevo">Registrar tour</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Encabezado;

