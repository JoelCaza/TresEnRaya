import { Link } from 'react-router-dom';
import { useEffect, useState, useContext, useMemo } from 'react';
import { CartContext } from '../services/CartContext';
import { ProductCard } from '../componentes/ProductCard';
import '../styles/pages/Catalog.css';

export const Catalogo = () => {
    const [busqueda, setBusqueda] = useState("");
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    
    const [paginaActual, setPaginaActual] = useState(1);
    const productosPorPagina = 6; 

    const { agregarAlCarrito } = useContext(CartContext);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/productos`);
                if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
                const data = await res.json();
                setProductos(data.productos);
            } catch (error) {
                console.error("Error al obtener productos:", error);
            } finally {
                setCargando(false);
            }
        };
        obtenerProductos();
    }, []);

    const productosFiltrados = useMemo(() => {
        return productos.filter(p => 
            p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
            p.categoria.toLowerCase().includes(busqueda.toLowerCase())
        );
    }, [productos, busqueda]);

    const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
    const indiceFinal = paginaActual * productosPorPagina;
    const indiceInicial = indiceFinal - productosPorPagina;
    const productosPaginados = productosFiltrados.slice(indiceInicial, indiceFinal);

    if (cargando) return <div className="loader">Cargando productos... ⏳</div>;

    return (
        <div className="catalog-container">
            <header className="catalog-header">
                <h1>Nuestro Catálogo</h1>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Busca por nombre o categoría..."
                        value={busqueda}
                        onChange={(e) => { setBusqueda(e.target.value); setPaginaActual(1); }}
                        className="search-input"
                    />
                </div>
            </header>
            
            <div className="products-grid">
                {productosPaginados.map((prod) => (
                    <div key={prod.id} className="catalog-item">
                        <ProductCard producto={{...prod, enStock: prod.stock > 0}} />
                        <Link to={`/productos/${prod.id}`} className="view-detail-link">
                            <button className="secondary-btn" style={{ width: "100%", marginTop: "12px", padding: "12px", borderRadius: "12px", border: "1px solid #e5e7eb", background: "#fff", fontWeight: "600", cursor: "pointer" }}>
                                Ver Detalles
                            </button>
                        </Link>
                    </div>
                ))}
            </div>

            <div className="pagination">
                <button 
                    disabled={paginaActual === 1} 
                    onClick={() => setPaginaActual(p => p - 1)}
                    className="pagination-btn"
                >
                    Anterior
                </button>
                <span className="page-info">Página {paginaActual} de {totalPaginas || 1}</span>
                <button 
                    disabled={paginaActual >= totalPaginas} 
                    onClick={() => setPaginaActual(p => p + 1)}
                    className="pagination-btn"
                >
                    Siguiente
                </button>
            </div>
        </div>
    );
};
