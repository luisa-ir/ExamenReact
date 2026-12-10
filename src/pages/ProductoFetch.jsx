import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const URL_FAKESTORE = 'https://fakestoreapi.com/products';

function ProductosFetch() {

  const [productos, setProductos] = useState([]); // datos de la API
  const [cargando, setCargando] = useState(true); // ¿está cargando?
  const [error, setError] = useState(null); // mensaje de error
  const [busqueda, setBusqueda] = useState(''); // texto del buscador
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

}
export default ProductosFetch;
