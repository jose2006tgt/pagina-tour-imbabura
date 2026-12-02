import React from 'react';
import { Link } from 'react-router-dom';

function Inicio() {
  return (
    <>
      <section className="hero"><div className="container">
        <p className="eyebrow">ECUADOR · ANDES DEL NORTE</p>
        <h1>Imbabura se vive<br /><em>sin apuro.</em></h1>
        <p>Lagunas, oficios y caminos compartidos. Encuentra una experiencia local y reserva tu lugar.</p>
        <Link className="btn btn-light" to="/tours">Explorar experiencias →</Link>
      </div></section>
      <section className="container py-5">
        <p className="eyebrow">VIAJAR CON SENTIDO</p>
        <h2>Un territorio, muchas maneras de conocerlo.</h2>
        <p>Elige una experiencia local, conoce sus detalles y reserva tu lugar.</p>
        <Link to="/tours">Ver todos los tours →</Link>
      </section>
    </>
  );
}

export default Inicio;

