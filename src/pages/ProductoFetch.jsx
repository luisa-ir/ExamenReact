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

  // El arreglo vacío [] significa: "ejecútalo solo al montar".
    useEffect(() => {
    const controlador = new AbortController();
    const cargarProductos = async () => {
    try {
        setCargando(true);

        const respuesta = await fetch(URL_FAKESTORE, {
        signal: controlador.signal,
        });
        
        if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const normalizados = datos.map((p) => ({
        id: `fs-${p.id}`,
        titulo: p.title,
        precio: p.price,
        imagen: p.image,
        categoria: p.category,
        }));

        setProductos(normalizados);

        setError(null);
    } catch (err) {
        // Si fue una cancelación, no es un error real
        if (err.name !== 'AbortError') {
        setError('No se pudieron cargar los productos. ' + err.message);
        }
    } finally {
        // Solo apagamos el "cargando" si la petición no fue cancelada
        if (!controlador.signal.aborted) setCargando(false);
    }
    };

    
);
}

export default ProductosFetch;




