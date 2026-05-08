import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './styles.css';

const Form = () => {
  const form = useRef();
  const [enviando, setEnviando] = useState(false);

 const sendEmail = (e) => {
    e.preventDefault();
    setEnviando(true);

    emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,   
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID, 
      form.current, 
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY    
    )
    .then((result) => {
        alert("¡Mensaje enviado con éxito!");
        form.current.reset();
        setEnviando(false);
    }, (error) => {
        alert("Error: " + (error.text || "No se pudo enviar el mensaje"));
        setEnviando(false);
    });
  };

  return (
    <section className="contacto-section" id="contacto">
      
      <div className="contacto-container">
        <div className="contacto-info">
          <p className="cursiva info-text">¿Tenés un proyecto en mente? Escribime y charlemos.</p>
          <div className="links-directos">
            <a href="mailto:m.demartino99@gmail.com"><p><strong>Mail:</strong> m.demartino99@gmail.com</p></a>
            <a href='https://www.linkedin.com/in/marianela-de-martino-33526b145/' target='_blank' rel="noreferrer"><p><strong>LinkedIn:</strong> Marianela De Martino</p></a>
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="contacto-form">
          <div className="input-group">
            <input type="text" name="user_name" placeholder="Nombre" required />
            <input type="email" name="user_email" placeholder="Email" required />
          </div>
          <input type="text" name="subject" placeholder="Asunto" required />
          <textarea name="message" placeholder="Tu mensaje" rows="5" required />
          
          <button type="submit" className="btn-enviar" disabled={enviando}>
            {enviando ? "Enviando..." : "Contactar"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Form;