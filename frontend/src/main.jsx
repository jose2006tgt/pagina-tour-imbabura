import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import App from './App.jsx';

class ErrorVisible extends React.Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('Error al renderizar Senderos de Imbabura:', error, info); }
  render() {
    if (this.state.error) return <main className="container py-5"><h1>No se pudo cargar la aplicación</h1><p>{this.state.error.message}</p><button className="btn btn-primary" onClick={() => window.location.reload()}>Recargar</button></main>;
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><ErrorVisible><App /></ErrorVisible></BrowserRouter></React.StrictMode>);

