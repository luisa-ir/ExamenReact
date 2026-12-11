import {useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

import {useCarritoStore} from '../store/carritoStore.js';
import logo from '../assets/logo.png';

function Header() {
    const navigate = useNavigate();

     //calculamos el total de unidades en el carrito
    const totalUnidades = useCarritoStore((state) => 
        state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0));
    useEffect(()=>{
        document.title =
        totalUnidades > 0 ? `(${totalUnidades}) TecnoValle` : 'TecnoValle';
    }, [totalUnidades]);   
    return (
    <header className="header">
        <div className = "header__marca">
            <img src={logo} alt="logo TecnoValle" className="header__logo" />
            <div>
                <h1 className = "header__titulo">TecnoValle</h1>
                <p className = "header__lema"> tu tienda online con los mejores productos tecnologicos</p>
            </div>
        </div>
        <button 
        type="button" 
        className="header__carrito"
        onClick={() => navigate('/compras')}
        aria-label={`ver carrito, ${totalUnidades} productos`}
        >

        <ShoppingCart aria-hidden="true" size={24} />
        {totalUnidades > 0 &&(<span className="header__burbuja">{totalUnidades}</span>)}
        </button> 
    </header>
    );
};

export default Header;