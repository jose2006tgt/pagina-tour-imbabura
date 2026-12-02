const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.mensaje || 'No se pudo completar la solicitud.');
  }
  return data;
}

export function listarTours(busqueda = '', options = {}) {
  return request(`/tours?buscar=${encodeURIComponent(busqueda)}`, options);
}

export function obtenerTour(id) {
  return request(`/tours/${encodeURIComponent(id)}`);
}

export function crearTour(tour) {
  return request('/tours', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tour) });
}

export function crearReserva(reserva) {
  return request('/reservas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reserva) });
}

