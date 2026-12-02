import React from 'react';

function EstadoCarga({ cargando, error }) {
  return <>{cargando && <p role="status">Cargando…</p>}{error && <div className="alert alert-danger" role="alert">{error}</div>}</>;
}

export default EstadoCarga;

