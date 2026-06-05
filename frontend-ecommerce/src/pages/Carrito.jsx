import { useContext, useState } from "react";
import { CartContext } from "../services/CartContext.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/pages/Cart.css";

export const Carrito = () => {
    const { carrito, eliminarDelCarrito, vaciarCarrito } = useContext(CartContext);
    const [mensaje, setMensaje] = useState("");
    const navigate = useNavigate();

    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

    const handleRealizarPedido = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setMensaje("Debes iniciar sesión para comprar");
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/pedidos/realizarPedido`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ carrito })
            });

            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}. No se encontró la ruta en el servidor.`);
            }

            const data = await res.json();
            setMensaje("¡Pedido realizado con éxito!");
            vaciarCarrito();

        } catch (error) {
            console.error("Error:", error);
            setMensaje(error.message);
        }
    };

    return (
        <div className="cart-container">
            <h2>Tu Carrito de Compras</h2>
            {mensaje && <div className={`message ${mensaje.includes('éxito') ? 'message-success' : 'message-error'}`} style={{ marginBottom: "20px" }}>{mensaje}</div>}

            {carrito.length === 0 ? (
                <div className="empty-cart">
                    <p>El carrito está vacío. ¡Explora nuestros productos!</p>
                </div>
            ) : (
                <div>
                    <ul className="cart-list">
                        {carrito.map((item) => (
                            <li key={item.producto_id} className="cart-item">
                                <div className="cart-item-info">
                                    <span className="cart-item-name">{item.nombre}</span>
                                    <span className="cart-item-price">${item.precio} x {item.cantidad}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <span style={{ fontWeight: 800 }}>${(item.precio * item.cantidad).toFixed(2)}</span>
                                    <button
                                        onClick={() => eliminarDelCarrito(item.producto_id)}
                                        className="remove-btn"
                                    >
                                        Quitar
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="cart-summary">
                        <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
                        <button
                            onClick={handleRealizarPedido}
                            className="checkout-btn"
                        >
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
