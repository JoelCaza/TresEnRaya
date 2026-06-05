import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../styles/pages/Catalog.css';

export const DetalleProducto = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/productos/${id}`);
        if (!res.ok) throw new Error("Producto no encontrado");
        
        const data = await res.json();
        setProducto(data); 
      } catch (error) {
        console.error("Error:", error);
        setProducto(null);
      } finally {
        setCargando(false);
      }
    };

    fetchProducto();
  }, [id]);

  if (cargando) return <div className="loader">Cargando detalles... ⏳</div>;
  if (!producto) return <div className="error-msg">Producto no encontrado 😥</div>;

  return (
    <div className="detail-container">
      <Link to="/productos" className="back-btn">
        ← Volver al Catálogo
      </Link>
      
      <h2>{producto.nombre}</h2>
      <h1 className="detail-price">${producto.precio}</h1>
      <p className="detail-desc">{producto.descripcion}</p>
      
      <div className="detail-info">
        <span>Stock: {producto.stock}</span>
        <span>Categoría: {producto.categoria}</span>
      </div>
    </div>
  );
};
