import React from 'react';
import { createRoot } from 'react-dom/client';

// Tipografía Roboto (pesos 300, 400, 500 y 700).
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

// Solo grilla y utilidades de Bootstrap: NO se importa bootstrap.min.css.
import 'bootstrap/dist/css/bootstrap-grid.min.css';
import 'bootstrap/dist/css/bootstrap-utilities.min.css';

import App from './App.jsx';

// Punto de montaje de Vite (no es manipulación del DOM dentro de un
// componente React: es el bootstrap habitual de la aplicación).
const contenedor = document.getElementById('root');

if (!contenedor) {
  throw new Error('No se encontró el contenedor #root en index.html');
}

createRoot(contenedor).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
