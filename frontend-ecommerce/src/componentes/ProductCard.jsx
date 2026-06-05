import '../styles/components/ProductCard.css';

export const ProductCard = ({ producto }) => {
  return (
    <div className="product-card">
      <h3>{producto.nombre}</h3>
      <p className="product-category">Categoría: {producto.categoria}</p>
      <h2 className="product-price">${producto.precio}</h2>

      {producto.enStock ? (
        <span className="stock-badge available">
          ✅ Disponible
        </span>
      ) : (
        <span className="stock-badge out-of-stock">
          ❌ Agotado
        </span>
      )}
      
      <button disabled={!producto.enStock} className="add-button">
        Agregar al Carrito
      </button>
    </div>
  );
};
