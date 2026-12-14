
import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const URL_BASE = 'https://dummyjson.com/products';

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

function ProductosFetch() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('tecnologia');

  const agregarProducto = useCarritoStore(
    (state) => state.agregarProducto
  );

  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);
        setError(null);

        const categoriasCargadas =
          categoria === 'tecnologia'
            ? CATEGORIAS_TECNOLOGIA
            : [categoria];

        const respuestas = await Promise.all(
          categoriasCargadas.map(async (categoriaTecnologia) => {
            const respuesta = await fetch(
              `${URL_BASE}/category/${categoriaTecnologia}?limit=0`,
              { signal: controlador.signal }
            );

            if (!respuesta.ok) {
              throw new Error(`Error HTTP ${respuesta.status}`);
            }

            const datos = await respuesta.json();

            if (!Array.isArray(datos.products)) {
              throw new Error(
                'La API no devolvió una lista válida de productos.'
              );
            }

            return datos.products;
          })
        );

        const todosLosProductos = respuestas.flat();

        const normalizados = todosLosProductos.map((p) => ({
          id: `dj-${p.id}`,
          titulo: p.title,
          precio: p.price,
          imagen: p.thumbnail,
          categoria: p.category,
        }));

        setProductos(normalizados);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(
            'No se pudieron cargar los productos. ' + err.message
          );
          setProductos([]);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    };

    cargarProductos();

    return () => controlador.abort();
  }, [categoria]);

  // Filtro por nombre
  const productosFiltrados = Array.isArray(productos)
    ? productos.filter((p) =>
        p.titulo.toLowerCase().includes(busqueda.toLowerCase())
      )
    : [];

  if (cargando) {
    return (
      <div className="estado estado--cargando">
        <span className="spinner" aria-hidden="true"></span>
        Cargando productos con fetch...
      </div>
    );
  }

  if (error) {
    return (
      <div className="estado estado--error">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta">fetch</span>
        </h2>

        {/* Buscador */}
        <input
          type="search"
          className="buscador"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {/* Filtro por categorías */}
        <select
          className="buscador"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          {CATEGORIAS.map((cat) => (
            <option key={cat.valor} value={cat.valor}>
              {cat.texto}
            </option>
          ))}
        </select>
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="estado">
          No hay productos que coincidan con "{busqueda}".
        </p>
      ) : (
        <div className="grilla">
          {productosFiltrados.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img
                  src={producto.imagen}
                  alt={producto.titulo}
                  loading="lazy"
                />
              </div>

              <span className="tarjeta__categoria">
                {producto.categoria}
              </span>

              <h3 className="tarjeta__titulo">
                {producto.titulo}
              </h3>

              <p className="tarjeta__precio">
                {formatearPrecio(producto.precio)}
              </p>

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
}

export default ProductosFetch;
