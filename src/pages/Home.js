import { useState, useEffect } from "react";
import songs from "../data/songs";
import Card from "../components/Card";

function Home({ setCurrentIndex, currentIndex }) {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");

  // ⭐ Favorites (persisted)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  // 🔍 FINAL FILTER LOGIC (FIXED)
  const filteredSongs = songs
    .filter((song) => {
      // search
      const matchSearch = song.title
        .toLowerCase()
        .includes(query.toLowerCase());

      // favorites
      if (selectedCategory === "favorites") {
        return matchSearch && favorites.includes(song.id);
      }

      // all
      if (selectedCategory === "all") {
        return matchSearch;
      }

      // category (case-insensitive)
      return (
        matchSearch &&
        song.category &&
        song.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    });

  return (
    <div>
      <h2>Trending now</h2>

      {/* CATEGORY BUTTONS */}
      <div className="playlist-buttons">
        <button
          className={selectedCategory === "all" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button>

        <button
          className={selectedCategory === "chill" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("chill")}
        >
          Chill
        </button>

        <button
          className={selectedCategory === "romantic" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("romantic")}
        >
          Romantic
        </button>

        <button
          className={selectedCategory === "lofi" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("lofi")}
        >
          Lo-fi
        </button>

        <button
          className={selectedCategory === "instrumental" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("instrumental")}
        >
          Instrumental
        </button>

        {/* 🔥 FIX: use "favorites" not "favourites" */}
        <button
          className={selectedCategory === "favorites" ? "active-btn" : ""}
          onClick={() => setSelectedCategory("favorites")}
        >
          Favorites
        </button>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search songs..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-bar"
      />

      {/* LOADING */}
      {loading ? (
        <p style={{ padding: "20px" }}>Loading songs...</p>
      ) : (
        <>
          {/* ❌ EMPTY STATE (moved OUTSIDE map) */}
          {filteredSongs.length === 0 && (
            <div style={{ padding: "20px" }}>
              <h3>No songs found 😔</h3>
              <p>Try another search or category</p>
            </div>
          )}

          <div className="card-container">
            {filteredSongs.map((song) => {
              const originalIndex = songs.findIndex(
                (s) => s.id === song.id
              );

              return (
                <Card
                  key={song.id}
                  song={song}
                  onSelect={() => setCurrentIndex(originalIndex)}
                  isFavorite={favorites.includes(song.id)}
                  toggleFavorite={() => toggleFavorite(song.id)}
                  isActive={songs[currentIndex]?.id === song.id}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;