import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Mensaje from "../components/Mensaje.jsx";
import { obtenerTour } from "../services/api.js";
import { formatoMoneda } from "../utils/formato.js";
import { imagenDelTour } from "../utils/imagen.js";

function DetalleTour() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    obtenerTour(id)
      .then(setTour)
      .catch(() => setError("No encontramos ese tour."));
  }, [id]);
  return (
    <main className="container py-5">
      <Link to="/tours">← Todos los tours</Link>
      <Mensaje tipo="danger">{error}</Mensaje>
      {!tour && !error && <p role="status">Cargando detalles…</p>}
      {tour && (
        <article className="detail">
          <img className="detail-image" src={imagenDelTour(tour)} alt={`Paisaje de ${tour.nombre}`} />
          <p className="eyebrow">
            {tour.canton} · {tour.tipo}
          </p>
          <h1>{tour.nombre}</h1>
          <p>{tour.descripcion}</p>
          <p>
            Precio: {formatoMoneda(tour.precio)} ·{" "}
            {tour.cupos > 0
              ? `Quedan ${tour.cupos} cupos`
              : "Sin cupos disponibles"}
          </p>
          {tour.cupos > 0 && (
            <Link className="btn btn-primary" to={`/reserva/${tour.id}`}>
              Reservar este tour
            </Link>
          )}
        </article>
      )}
    </main>
  );
}

export default DetalleTour;
