import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MediaList from "../components/MediaList";
import { media_data } from "../data/media_data";

export default function Media() {
  const moviesCount = media_data.filter((item) => item.type === "movie").length;
  const showsCount = media_data.filter((item) => item.type === "tvshow").length;

  return (
    <div>
      <Header />
      <main>
        <section className="page-header">
          <h1>Media Catalog</h1>
          <p>
            Browse our unified catalog of movies and series. Choose by type and find your next watch.
          </p>
          <p className="media-summary">{moviesCount} movies • {showsCount} TV shows</p>
        </section>
        <MediaList title="All Media" items={media_data} />
      </main>
      <Footer />
    </div>
  );
}
