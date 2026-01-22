import React from 'react';
import './Card.css';

const Card = ({ models, onCardClick }) => {
  return (
    <div className="asset-grid">
      {models.map((model) => (
        <div
          key={model.id}
          className="asset-card"
          onClick={() => onCardClick(model)}
        >
          <div className="card-thumbnail">
            {model.thumbnail ? (
              <img src={model.thumbnail} alt={model.name} />
            ) : (
              <div className="thumbnail-placeholder">
                <span>3D Models</span>
              </div>
            )}
          </div>
          <div className="card-name">{model.name}</div>
        </div>
      ))}
    </div>
  );
};

export default Card;
