import { useState, useEffect } from "react";

export const AdminProductos = () => {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [mensaje, setMensaje] = useState("");
    
    const [form, setForm] = useState({
        categoria_id: "",
        nombre: "",
        descripcion: "",
        precio: "",
        stock: ""
    });
    
    const [editandoId, setEditandoId] = useState(null);

    useEffect(() => {
        cargarProductos();
        cargarCategorias();
    }, []);

    const cargarProductos = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/productos`);
            const data = await res.json();
            if (res.ok) setProductos(data.productos);
        } catch (error) {
            console.error("Error al cargar productos:", error);
        }
    };

    const cargarCategorias = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/categorias/obtenerCategorias`);
            const data = await res.json();
            if (res.ok) setCategorias(data.categorias);
        } catch (error) {
            console.error("Error al cargar categorías:", error);
        }
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje("");

        const metodo = editandoId ? "PUT" : "POST";
        const url = editandoId 
            ? `${import.meta.env.VITE_API_URL}/productos/${editandoId}` 
            : `${import.meta.env.VITE_API_URL}/productos`;
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(url, {
                method: metodo,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(form)
            });

            const data = await res.json();

            if (res.ok) {
                setMensaje(`Producto ${editandoId ? 'actualizado' : 'creado'} con éxito`);
                setForm({ categoria_id: "", nombre: "", descripcion: "", precio: "", stock: "" });
                setEditandoId(null);
                cargarProductos(); 
            } else {
                setMensaje("Error: " + data.error);
            }
        } catch (error) {
            console.error("Error guardando producto:", error);
            setMensaje("Error de conexión al guardar.");
        }
    };

    const handleEditar = (prod) => {
        setEditandoId(prod.id);
        const categoriaEncontrada = categorias.find(c => c.nombre === prod.categoria);
        
        setForm({
            categoria_id: categoriaEncontrada ? categoriaEncontrada.id : "",
            nombre: prod.nombre,
            descripcion: prod.descripcion,
            precio: prod.precio,
            stock: prod.stock
        });
        window.scrollTo(0, 0); 
    };

    const handleEliminar = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/productos/${id}`, {
                method: "DELETE"
            });

            if (res.ok) {
                setMensaje("Producto eliminado");
                cargarProductos();
            } else {
                const data = await res.json();
                setMensaje("Error: " + data.error);
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    };

    const cancelarEdicion = () => {
        setEditandoId(null);
        setForm({ categoria_id: "", nombre: "", descripcion: "", precio: "", stock: "" });
    };

    return (
        <div>
            <h1>Gestión de Inventario</h1>

            {mensaje && <p>{mensaje}</p>}

            <div>
                <h2>{editandoId ? "Editar Producto" : "Agregar Nuevo Producto"}</h2>
                <form onSubmit={handleSubmit}>
                    
                    <select name="categoria_id" value={form.categoria_id} onChange={handleChange} required>
                        <option value="">-- Selecciona una Categoría --</option>
                        {categorias.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                        ))}
                    </select>

                    <br /><br />
                    <input type="text" name="nombre" placeholder="Nombre del producto" value={form.nombre} onChange={handleChange} required />
                    <br /><br />
                    <input type="text" name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} required />
                    <br /><br />
                    
                    <input type="number" step="0.01" name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} required />
                    <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} required />
                    <br /><br />

                    <button type="submit">
                        {editandoId ? "Actualizar Producto" : "Guardar Producto"}
                    </button>
                    
                    {editandoId && (
                        <button type="button" onClick={cancelarEdicion}>
                            Cancelar
                        </button>
                    )}
                </form>
            </div>

            <hr />

            <h2>Listado de Productos</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map(prod => (
                        <tr key={prod.id}>
                            <td>{prod.nombre}</td>
                            <td>{prod.categoria}</td>
                            <td>${prod.precio}</td>
                            <td>{prod.stock}</td>
                            <td>
                                <button onClick={() => handleEditar(prod)}>Editar</button>
                                <button onClick={() => handleEliminar(prod.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};