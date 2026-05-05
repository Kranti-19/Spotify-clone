function Card({ song, onSelect, isFavorite, toggleFavorite, isActive }) {
  return (
    <div
      className={`card ${isActive ? "active" : ""}`}
      onClick={onSelect}
    >
      <div className="card-img">
        <img
          src={song.image}
          alt={song.title}
          style={{
            objectPosition: song.position || "center"
          }}
        />

        {/* ▶ play */}
        <div className="play-btn">▶</div>

        {/* ❤️ favorite */}
        <div
          className="fav-btn"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite();
          }}
        >
          {isFavorite ? "❤️" : "🤍"}
        </div>
      </div>

      <h3>{song.title}</h3>
      <p>{song.desc}</p>
    </div>
  );
}

export default Card;