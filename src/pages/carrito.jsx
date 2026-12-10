import { useNavigate } from 'react-router-dom';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

function Carrito() {
const navigate = useNavigate();

  // Estado y acciones del store 
const productos = useCarritoStore((state) => state.productos);
const sumarCantidad = useCarritoStore((state) => state.sumarCantidad);
const restarCantidad = useCarritoStore((state) => state.restarCantidad);
const eliminarProducto = useCarritoStore((state) => state.eliminarProducto);

  // Carrito vacío: mensaje + botón para volver al catálogo
if (productos.length === 0) {
    return (
    <div className="estado estado--vacio">
        <p>Tu carrito está vacío </p>
        <button
        type="button"
        className="btn btn--primario"
        onClick={() => navigate('/catalogo')}
        >
        Ir al vitrina
        </button>
    </div>
    );
  }

)
}
export default Carrito;