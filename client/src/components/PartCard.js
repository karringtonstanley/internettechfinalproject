import React from 'react';

export default function PartCard({ part }) {
  return (
    <div className="part-card">
      <div className="part-card-header">
        <div className="part-pill">{part.condition}</div>
        <div className="part-price">${Number(part.price).toFixed(2)}</div>
      </div>

      <h3 className="part-title">{part.title}</h3>

      <div className="part-meta">
        <span className="part-meta-label">Vehicle</span>
        <span>
          {part.year} {part.make} {part.model}
        </span>
      </div>

      {part.description ? (
        <p className="part-desc">{part.description}</p>
      ) : (
        <p className="part-desc muted">No description provided.</p>
      )}

      <div className="part-footer">
        <span className="seller">
          Seller: <strong>{part.sellerName}</strong>
        </span>
      </div>
    </div>
  );
}
