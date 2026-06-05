import { useState } from "react";

export const Chatbot = () => {
    const [pregunta, setPregunta] = useState("");
    const [respuesta, setRespuesta] = useState("");
    const [cargando, setCargando] = useState(false);

    const enviarPregunta = async (e) => {
        e.preventDefault();
        setCargando(true);
        setRespuesta("");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/bot/preguntar`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ pregunta })
            });
            const data = await res.json();
            setRespuesta(data.respuesta);
        } catch (error) {
            setRespuesta("Error al contactar al asistente.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={{ border: "2px solid #3b82f6", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
            <h3>🤖 Asistente Virtual</h3>
            <form onSubmit={enviarPregunta}>
                <input 
                    type="text" 
                    value={pregunta}
                    onChange={(e) => setPregunta(e.target.value)}
                    placeholder="Ej. ¿Cuánto cuesta el envío?" 
                    style={{ width: "70%", padding: "10px" }}
                />
                <button type="submit" disabled={cargando} style={{ padding: "10px", marginLeft: "10px" }}>
                    {cargando ? "Pensando..." : "Preguntar"}
                </button>
            </form>
            
            {respuesta && (
                <div style={{ marginTop: "15px", padding: "15px", backgroundColor: "#f3f4f6", borderRadius: "5px" }}>
                    <strong>Bot:</strong> <p>{respuesta}</p>
                </div>
            )}
        </div>
    );
};