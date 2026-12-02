import React, { useEffect, useState } from 'react';
import TarjetaTour from '../components/TarjetaTour.jsx';
import EstadoCarga from '../components/EstadoCarga.jsx';
import { listarTours } from '../services/api.js';

function Tours() {
  const [busqueda, setBusqueda] = useState('');
  const [tours, setTours] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controlador = new AbortController();
    setCargando(true); setError('');
    listarTours(busqueda, { signal: controlador.signal }).then(setTours).catch((fallo) => {
      if (fallo.name !== 'AbortError') setError('La API no responde. Inicia el backend e intenta otra vez.');
    }).finally(() => setCargando(false));
    return () => controlador.abort();
  }, [busqueda]);

  return (
    <main className="container py-5">
      <p className="eyebrow">ENCUENTRA TU CAMINO</p><h1>Experiencias en Imbabura</h1>
      <label htmlFor="buscar" className="form-label">Buscar por nombre o cantón</label>
      <input id="buscar" className="form-control mb-4" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Cuicocha, Otavalo…" />
      <EstadoCarga cargando={cargando} error={error} />
      {!cargando && !error && tours.length === 0 && <p role="status">No encontramos tours.</p>}
      <div className="row g-3">{tours.map((tour) => <div className="col-md-6 col-lg-4" key={tour.id}><TarjetaTour tour={tour} /></div>)}</div>
    </main>
  );
}

export default Tours;

