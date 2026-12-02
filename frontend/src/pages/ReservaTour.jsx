import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Mensaje from "../components/Mensaje.jsx";
import { crearReserva, obtenerTour } from "../services/api.js";
import { fechaMinima, formatoMoneda } from "../utils/formato.js";

const inicial = { nombre: "", correo: "", fecha: "", personas: 1 };

function ReservaTour() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [formulario, setFormulario] = useState(inicial);
  const [mensaje, setMensaje] = useState("");
  useEffect(() => {
    obtenerTour(id)
      .then(setTour)
      .catch((fallo) => setMensaje(fallo.message));
  }, [id]);
  const actualizar = (e) =>
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  async function enviar(e) {
    e.preventDefault();
    if (!tour) return;
    if (
      !formulario.nombre ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.correo) ||
      formulario.fecha < fechaMinima() ||
      +formulario.personas < 1 ||
      +formulario.personas > tour.cupos
    ) {
      setMensaje("Revisa los campos, la fecha y los cupos disponibles.");
      return;
    }
    try {
      const respuesta = await crearReserva({
        ...formulario,
        tour_id: +id,
        personas: +formulario.personas,
      });
      setMensaje(
        `Reserva confirmada. Total: ${formatoMoneda(respuesta.reserva.total_pagar)}`,
      );
      setFormulario(inicial);
    } catch (fallo) {
      setMensaje(fallo.message);
    }
  }
  return (
    <main className="container narrow py-5">
      <h1>Reservar {tour?.nombre}</h1>
      <Mensaje>{mensaje}</Mensaje>
      {!tour && !mensaje && <p role="status">Cargando…</p>}
      {tour && (
        <form className="panel" onSubmit={enviar}>
          {[
            ["nombre", "Nombre completo", "text"],
            ["correo", "Correo electrónico", "email"],
            ["fecha", "Fecha", "date"],
            ["personas", "Número de personas", "number"],
          ].map(([nombre, etiqueta, tipo]) => (
            <div key={nombre}>
              <label className="form-label" htmlFor={nombre}>
                {etiqueta}
              </label>
              <input
                className="form-control mb-3"
                id={nombre}
                name={nombre}
                type={tipo}
                min={tipo === "date" ? fechaMinima() : 1}
                max={nombre === "personas" ? tour.cupos : undefined}
                value={formulario[nombre]}
                onChange={actualizar}
                required
              />
            </div>
          ))}
          <p>
            Total estimado:{" "}
            <b>{formatoMoneda(tour.precio * Number(formulario.personas))}</b>
          </p>
          <button className="btn btn-primary">Confirmar reserva</button>
        </form>
      )}
    </main>
  );
}

export default ReservaTour;
