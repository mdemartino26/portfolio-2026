import React from 'react';
import './styles.css'

const CardExperiencia = ({ rol, institucion, fecha, tags }) => {
  return (
    <div className="card-experiencia">
      <div className="card-left">
        <h2 className="experiencia-rol">{rol}</h2>
      </div>
      
      <div className="card-right">
        <div className="institucion-info">
          <h3 className="institucion-nombre">{institucion}</h3>
          <p className="experiencia-fecha">{fecha}</p>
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

export default CardExperiencia;