export function formatoMoneda(valor) {
  return new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' }).format(Number(valor) || 0);
}

export function fechaMinima() {
  return new Date().toISOString().slice(0, 10);
}

