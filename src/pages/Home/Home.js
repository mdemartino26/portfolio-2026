import React, { useEffect } from "react"; 
import AOS from "aos"; 
import "aos/dist/aos.css"; 
import { useTranslation } from "react-i18next";
import Navbar from "../../components/NavBar/Navbar";
import TituloPpal from "../../components/TituloPpal/TituloPpal";
import Intro from "../../components/Intro/Intro";
import Lista from "../../components/Intro/Lista";
import "./styles.css";
import Subtitulo from "../../components/Subtitulo/Subtitulo";
import TextoBase from "../../components/TextoBase/TextoBase";
import Form from "../../components/Form/Form"

const Hero = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="hero-wrapper">
      <Navbar />

      <section className="hero-container">
        <div className="descrip-lista">
          <div data-aos="fade-right">
            <Intro />
          </div>

          <div data-aos="fade-left" data-aos-delay="300">
            <Lista />
          </div>
        </div>

        <div data-aos="zoom-in-up" data-aos-delay="600">
         <TituloPpal texto="MARIANELA DE MARTINO" />
        </div>

        <div
          className="hero-scroll-indicator"
          data-aos="fade-up"
          data-aos-delay="1000"
        >
          {t("scroll")}
        </div>
      </section>

      <section className="sobre-mi">
        <div data-aos="fade-up">
          <Subtitulo />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <TextoBase className="descrip-yo">
            Soy <span>Desarrolladora Multimedia </span>recibida de la
            Universidad Maimónides y actualmente me formo como{" "}
            <span> Analista de Sistemas</span> en la Escuela Da Vinci.
          </TextoBase>
          <TextoBase className="descrip-yo">
            Mi enfoque está en crear interfaces intuitivas y funcionales,
            combinando una sólida base técnica en React.js y JavaScript con una
            mirada estratégica en UX/UI. Mi experiencia previa coordinando
            equipos me dio una capacidad única para entender los requerimientos
            del negocio y traducirlos en soluciones técnicas eficientes.
          </TextoBase>
          <TextoBase className="descrip-yo">
            <span>
              Busco constantemente desafíos donde pueda aplicar lógica de
              programación y diseño centrado en el usuario.
            </span>
          </TextoBase>
        </div>
      </section>

      <section class="formulario-ancho" data-aos="fade-up">
        <Form></Form>
      </section>
    </div>
  );
};

export default Hero;
