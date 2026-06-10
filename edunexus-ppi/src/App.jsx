import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Inicio from './paginas/inicio'
import Registro from './paginas/registro'
import Contacto from './paginas/contacto'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/Inicio" element={<Inicio />} />
                <Route path="/Registro" element={<Registro />} />
                <Route path="/Contacto" element={<Contacto />} />
            </Routes>
        </Router>
    )
}

export default App
