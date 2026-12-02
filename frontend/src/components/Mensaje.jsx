import React from 'react';

function Mensaje({ children, tipo = 'info' }) {
  if (!children) return null;
  return <div className={`alert alert-${tipo}`} role="alert" aria-live="polite">{children}</div>;
}

export default Mensaje;

