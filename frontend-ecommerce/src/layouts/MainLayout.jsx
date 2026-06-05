import { Outlet, Link } from 'react-router-dom'
import { useContext } from 'react';
import { CartContext } from '../services/CartContext';
import '../styles/layouts/MainLayout.css';

export const MainLayout = () => {
    const { carrito } = useContext(CartContext);
    const cantidadItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    
    return (
        <div className="layout-container">
            <nav className="navbar">
                <h3>Mi Tienda</h3>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Inicio</Link>
                    <Link to="/productos" className="nav-link">Catálogo</Link>
                    <Link to="/categorias" className="nav-link">Categorías</Link>
                    <Link to="/productosAdmin" className="nav-link">Admin</Link>
                    <Link to="/mispedidos" className="nav-link">Pedidos</Link>
                    <Link to="/chatbot" className="nav-link">Chatbot</Link>
                </div>
                <Link to="/carrito" className="cart-link">
                    🛒 Carrito ({cantidadItems})
                </Link>
            </nav>

            <main className="main-content">
                <Outlet />
            </main>

            <footer className="footer">
                &copy; 2024 Mi Tienda. Todos los derechos reservados.
            </footer>
        </div>
    )
}
