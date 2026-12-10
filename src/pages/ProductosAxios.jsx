import { useState, useEffect } from 'react';
import axios from 'axios';

import { apiDummy } from '../Services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const CATEGORIAS = [
{ valor: 'todas', texto: 'Todas las categorías' },
{ valor: 'computadores', texto: 'Computadores' },
{ valor: 'tables', texto: 'Tables' },
{ valor: 'mause', texto: 'Meaus' },
];

function ProductosAxios (){
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [categoria, setCategoria] = useState('todas');
    
    const agregarProducto = useCarritoStore((state) => state.agregarProducto);

    useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
    try {
        setCargando(true);

        // Elegimos el endpoint según la categoría seleccionada-
        const endpoint =
        categoria === 'todas'
            ? '/products?limit=24'
            : `/products/category/${categoria}`;

        // Axios: la respuesta ya viene convertida en "data"
        const respuesta = await apiDummy.get(endpoint, {
        signal: controlador.signal,
        });

        
        // DummyJSON responde 
        const normalizados = respuesta.data.products.map((p) => ({
        id: `dj-${p.id}`, 
        titulo: p.title,
        precio: p.price,
        imagen: p.thumbnail,
        categoria: p.category,
        }));

        setProductos(normalizados);
        setError(null);
    } catch (err) {
        // detecta peticiones canceladas
        if (!axios.isCancel(err)) {
        setError('No se pudieron cargar los productos. ' + err.message);
        }
    } finally {
        if (!controlador.signal.aborted) setCargando(false);
    }
    };

    




};
export default ProductosAxios;
