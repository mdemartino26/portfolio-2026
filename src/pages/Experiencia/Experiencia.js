import React from "react";
import Navbar from "../../components/NavBar/Navbar";
import CardExperiencia from "../../components/CardExperiencia/CardExperiencia";
import "./styles.css";
import TituloPpal from "../../components/TituloPpal/TituloPpal";
import Form from "../../components/Form/Form";

function Experiencia() {
  return (
    <div className="hero-wrapper">
      <header>
        <Navbar />
      </header>
      <main className="content-container">
        <TituloPpal texto="EXPERIENCIA" className="educacion-styles" />

        <section className="experiencia-section">
          <div data-aos="fade-up">
            <CardExperiencia
              rol="Profesora adjunta: 
              Tecnologías de Frontend y 
              Desarrollo Web"
              institucion="Digital House"
              fecha="Agosto 2024 - Ahora"
              tags={["HTML 5", "Javascript", "React", "Firebase"]}
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <CardExperiencia
              rol="Ejecutiva de cuentas"
              institucion="Agencia Micó"
              fecha="Agosto 2024 - Ahora"
              tags={["Coordinación", "Calendarización", "Copywriting", "RRSS", "Creación de contenido"]}
            />
          </div>

           <div data-aos="fade-up" data-aos-delay="400">
            <CardExperiencia
              rol="Profesora adjunta: UX"
              institucion="Digital House"
              fecha="2024"
              tags={[
                "UX & UI",
                "Figma"
              ]}
            />
          </div>

          <div data-aos="fade-up">
            <CardExperiencia
              rol="Community Manager & Encargada de Ecommerce"
              institucion="Farmacia Daneri"
              fecha="Agosto 2023 - Agosto 2024"
              tags={[
                "Calendarización", "Creación de contenido", "Diseño", "Copywriting",
                "Mercado Libre", "Tienda Nube"
              ]}
            />
          </div>
        </section>

         <Form/>
      </main>
    </div>
  );
}

export default Experiencia;
