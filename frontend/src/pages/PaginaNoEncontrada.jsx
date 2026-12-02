import React from 'react';
import { Link } from 'react-router-dom';

function PaginaNoEncontrada() { return <main className="container py-5"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></main>; }

export default PaginaNoEncontrada;

