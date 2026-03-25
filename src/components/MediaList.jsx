import React from "react";
import "./MediaList.css";
import MediaCard from "./MediaCard";

export default function MediaList({ title, items }) {
  return (
    <section className="media-list">
      <h2 className="media-list__title">{title}</h2>
      <div className="media-list__grid">
        {items.map((item) => (
          <MediaCard
            key={item.id}
            title={item.title}
            cover={item.cover}
            rating={item.rating}
            type={item.type}
          />
        ))}
      </div>
    </section>
  );
}
