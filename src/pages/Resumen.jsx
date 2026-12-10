import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';
import { formatearPrecio } from '../utils/formato.js';

const COSTO_ENVIO = 5; 

function Resumen() {
const productos = useCarritoStore((state) => state.productos);
const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito);

const [mensaje, setMensaje] = useState('');
const unidades = productos.reduce((acc, p) => acc + p.cantidad, 0);
  const subtotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
const envio = productos.length > 0 ? COSTO_ENVIO : 0;
const total = subtotal + envio;

useEffect(() => {
    if (!mensaje) return; // si no hay mensaje, no hacemos nada

    const temporizador = setTimeout(() => setMensaje(''), 4000);

    // Limpieza: si el componente se desmonta antes, cancelamos
    return () => clearTimeout(temporizador);
}, [mensaje]);

const finalizarCompra = () => {
    setMensaje(`¡Gracias por tu compra de ${formatearPrecio(total)}! 🎉`);
    vaciarCarrito(); // acción de Zustand
};




}
export default Resumen;
