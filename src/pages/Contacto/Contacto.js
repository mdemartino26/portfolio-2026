import React from 'react'
import Navbar from '../../components/NavBar/Navbar'
import Form from '../../components/Form/Form'
import './styles.css';

function Contacto() {
  return (
    <div >
        <Navbar></Navbar>
        <section className='formulario-ancho'>
        <Form></Form>
        </section>
    </div>
  )
}

export default Contacto