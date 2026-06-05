import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { ProductCard } from './componentes/ProductCard.jsx'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Login } from './pages/Login.jsx'
import { MainLayout } from './layouts/MainLayout.jsx'
import { DetalleProducto } from './pages/DetalleProducto.jsx'
import { Catalogo } from './pages/Catalogo.jsx'
import { Home } from './pages/Home.jsx'
import { NOT_FOUND } from './pages/NotFound.jsx'
import { Categorias } from './pages/Categoria.jsx'
import { Carrito } from './pages/Carrito.jsx'
import './styles/App.css'
import { CartProvider } from './services/CartContext.jsx'
import { AdminProductos } from './pages/AdminProductos.jsx'
import { MisPedidos } from './pages/MisPedidos.jsx'
import { Chatbot } from './pages/Chatbot.jsx'
function App() {
 
  return (
    <CartProvider>


      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="Login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<MainLayout />}>

            <Route index element={<Home />} />
            <Route path="/productos" element={<Catalogo />} />
            <Route path="/productos/:id" element={<DetalleProducto />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path='/productosAdmin' element={<AdminProductos />} />
            <Route path='/mispedidos' element={<MisPedidos />} />
            <Route path='/chatbot' element={<Chatbot />} />

            <Route path='/carrito' element={<Carrito />} /> 
            <Route path='/*' element={<NOT_FOUND />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>

  );
}

export default App
