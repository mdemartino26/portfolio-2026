import React from 'react';
import './styles.css'

const CardEducacion = ({ titulo, institucion, fecha, tags }) => {
  return (
    <div className="card-educacion">
      <div className="card-left">
        <h2 className="educacion-titulo">{titulo}</h2>
      </div>
      
      <div className="card-right">
        <div className="institucion-info">
          <h3 className="institucion-nombre">{institucion}</h3>
          <p className="educacion-fecha">{fecha}</p>
        </div>
        
        <div className="tags-container">
          {tags.map((tag, index) => (
            <span key={index} className="tag-item">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardEducacion;