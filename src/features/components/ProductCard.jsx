import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="card__image-wrapper">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="card__content">
        <h3 className="card__title">{product.title}</h3>
        <p className="card__description">{product.description}</p>
        <div className="card__footer">
          <span className="card__price">{product.price}</span>
        
          <span className="card__rating">⭐ {product.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;