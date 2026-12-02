import React, { useState } from 'react';
import Mensaje from '../components/Mensaje.jsx';
import { crearTour } from '../services/api.js';

const inicial = { nombre: '', canton: '', tipo: 'lago', precio: '', cupos: '', descripcion: '', imagen_url: '' };

function NuevoTour() {
  const [formulario, setFormulario] = useState(inicial); const [mensaje, setMensaje] = useState('');
  const actualizar = (e) => setFormulario({ ...formulario, [e.target.name]: e.target.value });
  async function enviar(e) { e.preventDefault(); try { const tour = await crearTour({ ...formulario, precio: +formulario.precio, cupos: +formulario.cupos }); setMensaje(`Tour registrado: ${tour.nombre}`); setFormulario(inicial); } catch (fallo) { setMensaje(fallo.message); } }
  return <main className="container narrow py-5"><h1>Registrar un tour</h1><Mensaje>{mensaje}</Mensaje><form className="panel" onSubmit={enviar}>{[['nombre', 'Nombre'], ['canton', 'Cantón'], ['precio', 'Precio USD'], ['cupos', 'Cupos'], ['descripcion', 'Descripción'], ['imagen_url', 'URL de la imagen']].map(([nombre, etiqueta]) => <div key={nombre}><label className="form-label" htmlFor={nombre}>{etiqueta}</label><input className="form-control mb-3" id={nombre} name={nombre} type={nombre === 'imagen_url' ? 'url' : 'text'} value={formulario[nombre]} onChange={actualizar} required={nombre !== 'imagen_url'} placeholder={nombre === 'imagen_url' ? 'https://...' : ''} /></div>)}<label className="form-label" htmlFor="tipo">Tipo</label><select className="form-select mb-3" id="tipo" name="tipo" value={formulario.tipo} onChange={actualizar}><option value="lago">Lago</option><option value="cascada">Cascada</option><option value="mercado">Mercado</option><option value="montaña">Montaña</option></select><button className="btn btn-primary">Registrar tour</button></form></main>;
}

export default NuevoTour;

