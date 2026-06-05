import { useEffect, useState } from "react";

export const MisPedidos = () => {
    const [pedidos, setPedidos] = useState([]);

    useEffect(() => {
        const fetchPedidos = async () => {
            const token = localStorage.getItem("token");
            const res = await fetch(`${import.meta.env.VITE_API_URL}/pedidos/obtenerPedidos`, {
                headers: { "Authorization": `Bearer ${token}` }
            });
            const data = await res.json();
            setPedidos(data.data);
        };
        fetchPedidos();
    }, []);

    return (
        <div>
            <h2>Mis Compras</h2>
            <table border="1" style={{ width: "100%", textAlign: "left" }}>
                <thead>
                    <tr><th>ID Pedido</th><th>Total</th><th>Estado</th></tr>
                </thead>
                <tbody>
                    {pedidos.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>${p.total}</td>
                            <td><strong>{p.estado}</strong></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};