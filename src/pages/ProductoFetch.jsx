import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const URL_FAKESTORE = 'https://fakestoreapi.com/products';

const CATEGORIAS=[
    { valor: 'todas', texto: 'Todas las categorías' },
    { valor: 'laptops', texto: 'Computadores' },
    { valor: 'smartphones', texto: 'Celulares' },
    { valor: 'tablets', texto: 'Tabletas' },
    { valor: 'mobile-accessories', texto: 'Accesorios' },
];

function ProductosFetch() {

  const [productos, setProductos] = useState([]); // datos de la API
  const [cargando, setCargando] = useState(true); // ¿está cargando?
  const [error, setError] = useState(null); // mensaje de error
  const [busqueda, setBusqueda] = useState(''); // texto del buscador
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);
  const [categoria, setCategoria] = useState('todas');

  // El arreglo vacío [] significa: "ejecútalo solo al montar".
    useEffect(() => {
    const controlador = new AbortController();
    const cargarProductos = async () => {
    try {
        setCargando(true);

        const url = categoria === 'todas' ? 'https://dummyjson.com/products?limit=0'
        : `https://dummyjson.com/products/category/${categoria}?limit=0`;

        const respuesta = await fetch(url, {
        signal: controlador.signal,
        });
        
        if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        const normalizados = datos.productos.map((p) => ({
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

    cargarProductos();

    // FUNCIÓN DE LIMPIEZA: se ejecuta al desmontar el componente
    return () => controlador.abort();
}, [categoria]);

  // No necesita otro estado: se calcula en cada render.
const productosFiltrados = productos.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase())
);

if (cargando) {
    return (
    <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando productos con fetch...
    </div>
    );
}

if (error) {
    return <div className="estado estado--error">{error}</div>;
}

return (
    <div>
    <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
        FakeStoreAPI <span className="etiqueta">fetch</span>
        </h2>

        <select className="buscador"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        >
            {CATEGORIAS.map((cat)=>(
            <option key={cat.valor} value={cat.valor}>
                {cat.texto}
            </option>
        ))}
        </select>

        <input
        type="search"
        className="buscador"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        />
    </div>

    {productosFiltrados.length === 0 ? (
        <p className="estado">No hay productos que coincidan con "{busqueda}".</p>
    ) : (
        <div className="grilla">
        
        {productosFiltrados.map((producto) => (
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

export default ProductosFetch;




