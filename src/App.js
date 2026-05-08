import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';



import Hero from './pages/Home/Home'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Educacion from './pages/Educacion/Educacion';
import Experiencia from './pages/Experiencia/Experiencia';
import Contacto from './pages/Contacto/Contacto';
import Proyectos from './pages/Proyectos/Proyectos';
import CursorGlow from './components/CursorGlow/CursorGlow';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false, 
      mirror: true
    });
  }, []);

  const layoutStyle = {
    
    minHeight: '100vh',
    overflowX: 'hidden' 
  };

  return (
    <div style={layoutStyle} className='general'>
      <CursorGlow/>
      
      <Router>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/educacion" element={<Educacion />} />
          <Route path="/experiencia" element={<Experiencia />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>  
      </Router>
      
      
    </div>
  );
}

export default App;
