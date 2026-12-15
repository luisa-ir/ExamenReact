import { Routes, Route, Navigate} from 'react-router-dom';

import Layout from './Layouts/layouts.jsx';
import SectionCatalogo from './sections/SectionCatalogo.jsx';
import SectionCompras from './sections/SectionCompras.jsx';

import Inicio from './pages/Inicio.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';
import ProductosFetch from './pages/ProductoFetch.jsx';
import Carrito from './pages/carrito.jsx';
import Resumen from './pages/Resumen.jsx';
import NoEncontrado from './pages/NoEncontrado.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h1>inicio funcionando</h1>} />

        <Route path="catalogo" element={<SectionCatalogo/>}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
