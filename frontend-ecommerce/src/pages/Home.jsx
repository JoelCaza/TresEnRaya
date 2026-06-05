import { Link } from "react-router-dom";
import "../styles/pages/Home.css";

export const Home = () => {
    return (
        <div className="home-container">
            <h1>Bienvenido a Mi Tienda Online</h1>
            <p>
                Explora nuestra selección exclusiva de productos con la mejor calidad y servicio.
            </p>
            <div className="home-actions">
                <Link to="/productos" className="btn-primary">
                    Ver Catálogo
                </Link>
                <Link to="/login" className="btn-secondary">
                    Iniciar Sesión
                </Link>
            </div>
        </div>
    )
}
