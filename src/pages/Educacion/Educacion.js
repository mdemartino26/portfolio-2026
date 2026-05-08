import React from 'react'
import Navbar from '../../components/NavBar/Navbar'
import TituloPpal from '../../components/TituloPpal/TituloPpal'
import './styles.css'
import CardEducacion from '../../components/CardEducacion/CardEducacion'
import Form from '../../components/Form/Form'

function Educacion() {
  return (
    <div className="hero-wrapper"> 
      <header>
        <Navbar />
      </header>
      <main className="content-container"> 
        <TituloPpal texto="EDUCACIÓN" className='educacion-styles'/>

       <section className="educacion-section">
     
      <div data-aos="fade-up">
        <CardEducacion 
          titulo="Analista de sistemas"
          institucion="Escuela Da Vinci"
          fecha="Marzo 2026 - Ahora"
          tags={["desarrollo de software", "bases de datos"]}
        />
      </div>

     
      <div data-aos="fade-up" data-aos-delay="200">
        <CardEducacion 
          titulo="Licenciatura en Tecnología Multimedial"
          institucion="Universidad Maimonides"
          fecha="Marzo 2018 - Agosto 2025"
          tags={["desarrollo web", "UX & UI", "gestión de proyectos", "marketing digital"]}
        />
      </div>

   
      <div data-aos="fade-up" data-aos-delay="400">
        <CardEducacion 
          titulo="Desarrollo Web, JS y React"
          institucion="CoderHouse"
          fecha="2024"
          tags={["desarrollo web", "React"]}
        />
      </div>
    </section>

    <Form></Form>
      </main>
    </div>
  )
}

export default Educacion