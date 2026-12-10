import { useNavigate } from 'react-router-dom';

import bannerCatalogo from '../assets/banner-catalogo.svg';
import bannerCompras from '../assets/banner-compras.svg';

function Inicio() {
    const navigate = useNavigate();

return (
    <div className="inicio">
    <h2 className="inicio__titulo">Bienvenido a TecnoValle</h2>
    <p className="inicio__texto">
        conoce nuestros productos tecnologicos, agrégalos a tu
        carrito y revisa el resumen de tu compra.
    </p>

    <div className="inicio__tarjetas">
        <article className="tarjeta-inicio">
        <img src={bannerCatalogo} alt="Vista previa del catálogo" />
        <h3>Catálogo</h3>
        <p> (FakeStoreAPI) (DummyJSON).</p>
        <button
            type="button"
            className="btn btn--primario"
            onClick={() => navigate('/catalogo')}
        >
            Ver vitrina
        </button>
        </article>

        <article className="tarjeta-inicio">
        <img src={bannerCompras} alt="Vista previa del carrito" />
        <h3>Mis compras</h3>
        <p>Carrito </p>
        <button
            type="button"
            className="btn btn--secundario"
            onClick={() => navigate('/compras')}
        >
            Ir al carrito
        </button>
        </article>
    </div>
    </div>

);
};

export default Inicio;



