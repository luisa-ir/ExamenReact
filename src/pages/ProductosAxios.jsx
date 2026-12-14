import { useState, useEffect } from 'react';
import axios from 'axios';

import { apiDummy } from '../services/apiDummy.js';
import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const CATEGORIAS = [
  { valor: 'tecnologia', texto: 'Toda la tecnología' },
  { valor: 'laptops', texto: 'Computadores' },
  { valor: 'smartphones', texto: 'Celulares' },
  { valor: 'tablets', texto: 'Tabletas' },
  { valor: 'mobile-accessories', texto: 'Accesorios' },
];

const CATEGORIAS_TECNOLOGIA = [
  'laptops',
  'smartphones',
  'tablets',
  'mobile-accessories',
];

function ProductosAxios (){
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [categoria, setCategoria] = useState('tecnologia');
    
    const agregarProducto = useCarritoStore((state) => state.agregarProducto);

    useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
    try {
        setCargando(true);

        const categoriasCargadas =
        categoria === 'tecnologia'
            ? CATEGORIAS_TECNOLOGIA
            : [categoria];

        const respuestas = await Promise.all(
        categoriasCargadas.map((categoriaTecnologia) =>
            apiDummy.get(`/products/category/${categoriaTecnologia}?limit=0`, {
            signal: controlador.signal,
            })
        )
        );

        const normalizados = respuestas
        .flatMap((respuesta) => respuesta.data.products)
        .map((p) => ({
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

    cargarProductos();

    // Limpieza: si la categoría cambia rápido, cancelamos la anterior
    return () => controlador.abort();
}, [categoria]);

return (
    <div>
    <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
        DummyJSON <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>

        {/* Select CONTROLADO: al cambiar, se dispara el useEffect */}
        <select
        className="buscador"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        aria-label="Filtrar por categoría"
        >
        {CATEGORIAS.map((c) => (
            <option key={c.valor} value={c.valor}>
            {c.texto}
            </option>
        ))}
        </select>
    </div>

      {/* Render condicional con operadores ternarios */}
    {cargando ? (
        <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando productos con Axios...
        </div>
    ) : error ? (
        <div className="estado estado--error"> {error}</div>
    ) : (
        <div className="grilla">
        {productos.map((producto) => (
            <article key={producto.id} className="tarjeta">
            <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
            </div>
            <span className="tarjeta__categoria">{producto.categoria}</span>
            <h3 className="tarjeta__titulo">{producto.titulo}</h3>
            <p className="tarjeta__precio">{formatearPrecio(producto.precio)}</p>
            <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
            >
                Agregar al carrito
            </button>
            </article>
        ))}
        </div>
    )}
    </div>
);
};
export default ProductosAxios;
