import React from 'react';
import './styles.css';


const TextoBase = ({ children, className = "" }) => {
  return (
    <p className={`texto-estilizado cursiva ${className}`}>
      {children}
    </p>
  );
};

export default TextoBase;