import React from "react";
import "./MediaCard.css";

export default function MediaCard({ title, cover, rating, type }) {
  return (
    <div className="media-card">
      <img
        src={cover}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://via.placeholder.com/500x750?text=Image+Not+Available';
        }}
        alt={`Cover for ${title}`}
        className="media-card__image"
      />
      <div className="media-card__info">
        <div className="media-card__meta">
          <span className="media-card__type">{type === "movie" ? "Movie" : "TV Show"}</span>
          <span className="media-card__rating">⭐ {rating}</span>
        </div>
        <h3 className="media-card__title">{title}</h3>
      </div>
    </div>
  );
}
