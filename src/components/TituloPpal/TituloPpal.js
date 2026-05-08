import React from 'react'
import './styles.css';

function TituloPpal({ texto, className = "" }) {
  return (
    <h1 className={`titulo1 ${className}`}>
      {texto}
    </h1>
  );
}

export default TituloPpal