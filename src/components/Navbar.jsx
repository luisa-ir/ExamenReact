import {useNavigate, useLocation} from 'react-router-dom';

const BOTONES = [
    { texto: 'Inicio', ruta: '/', exacta: true },
    { texto: 'Vitrina', ruta: '/catalogo', exacta: false },
    { texto: 'Mi carrito', ruta: '/compras', exacta: true },
    { texto: 'Mi pedido', ruta: '/compras/resumen', exacta: true },
];

function Navbar (){
    //cambiar ruta
    const navigate = useNavigate();
    //url actual con 
    const {pathname}= useLocation();

    // Decide si un boton debe verse como "activo"
    const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);
    
    return (
    <nav className= "navbar" aria-label="navegacion principal">
        {BOTONES.map((boton) =>(
            <button
            key={boton.ruta}
            type="button"

             // Clase base + clase de estado activo
            className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
            onClick={() => navigate(boton.ruta)}
            >
                <span aria-hidden="true">{boton.icono}</span> {boton.texto}
                </button>
            ))}
            </nav>
    );

};
export default Navbar;