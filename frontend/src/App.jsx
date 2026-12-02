import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Encabezado from './components/Encabezado.jsx';
import PiePagina from './components/PiePagina.jsx';
import Inicio from './pages/Inicio.jsx';
import Tours from './pages/Tours.jsx';
import DetalleTour from './pages/DetalleTour.jsx';
import ReservaTour from './pages/ReservaTour.jsx';
import NuevoTour from './pages/NuevoTour.jsx';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada.jsx';

function App() {
  return <><Encabezado /><Routes><Route path="/" element={<Inicio />} /><Route path="/tours" element={<Tours />} /><Route path="/tour/:id" element={<DetalleTour />} /><Route path="/reserva/:id" element={<ReservaTour />} /><Route path="/nuevo" element={<NuevoTour />} /><Route path="*" element={<PaginaNoEncontrada />} /></Routes><PiePagina /></>;
}

export default App;

