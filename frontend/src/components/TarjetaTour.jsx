import React from 'react';
import { Link } from 'react-router-dom';
import { formatoMoneda } from '../utils/formato.js';
import { imagenDelTour } from '../utils/imagen.js';

function TarjetaTour({ tour }) {
  return (
    <article className="card p-3 h-100">
      <img className="tour-image" src={imagenDelTour(tour)} alt={`Paisaje de ${tour.nombre}`} loading="lazy" />
      <p className="eyebrow">{tour.canton} · {tour.tipo} · {formatoMoneda(tour.precio)}</p>
      <h2>{tour.nombre}</h2>
      <p>{tour.descripcion}</p>
      <p>{tour.cupos > 0 ? `Quedan ${tour.cupos} cupos` : 'Sin cupos disponibles'}</p>
      <h5 className="badge bg-danger text-dark">
        {tour.cupos >= 8 ? `Quedan ${tour.cupos} cupos` : 'CUPOS ACABADOS'}
      </h5>
      <Link to={`/tour/${tour.id}`}>Ver detalles →</Link>
    </article>
  );
}

export default TarjetaTour;

