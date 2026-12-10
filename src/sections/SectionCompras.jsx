import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-compras.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function SectionCompras() {

const distintos = useCarritoStore((state) => state.productos.length);

return (
    <section className="seccion">
    <img
        src={banner}
        alt="Portada de compras con un carrito de mercado"
        className="seccion__banner"
    />

    
    </section>
);
}

export default SectionCompras;
