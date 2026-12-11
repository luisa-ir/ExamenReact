import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/banner-catalogo.jpg';

function SectionCatalogo() {
return (
    <section className="seccion">
    <img
        src={banner}
        alt="Portada del catálogo "
        className="seccion__banner"
    />

    <div className="pestanas">
        <NavLink to="/catalogo" end className="pestanas__item">
        Cargados con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
        Cargados con Axios
        </NavLink>
    </div>

    <div className="seccion__contenido">
        <Outlet />
    </div>
    </section>
);
}

export default SectionCatalogo;
