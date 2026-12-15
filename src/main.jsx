import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './index.css';
import App from './App.jsx';

// Configuración automática de rutas para local y GitHub Pages
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

// Diagnóstico de rutas
console.log('BASE_URL:', import.meta.env.BASE_URL);
console.log('BASENAME:', basename);
console.log('RUTA ACTUAL:', window.location.pathname);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
