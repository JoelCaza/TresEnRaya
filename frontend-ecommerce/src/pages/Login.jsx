import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/pages/Login.css";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mensajeExito, setMensajeExito] = useState("");
    const [mensajeError, setMensajeError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensajeExito("");
        setMensajeError("");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("token", data.token);
                setMensajeExito("¡Bienvenido de nuevo! Redirigiendo...");
                setTimeout(() => {
                    navigate("/");
                }, 2000);
            } else {
                setMensajeError(data.error || "Credenciales incorrectas");
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            setMensajeError("Error de conexión con el servidor.");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <h2>Bienvenido</h2>
                    <p>Ingresa tus credenciales para continuar</p>
                </div>

                {mensajeExito && (
                    <div className="message message-success">
                        {mensajeExito}
                    </div>
                )}
                {mensajeError && (
                    <div className="message message-error">
                        {mensajeError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="tu@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="login-input"
                        />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="login-input"
                        />
                    </div>
                    <button type="submit" className="login-button">
                        Iniciar Sesión
                    </button>
                </form>

                <div className="login-footer">
                    <Link to="/" className="home-link">
                        <span>←</span> Volver al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
};
