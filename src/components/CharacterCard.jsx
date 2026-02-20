function CharacterCard({ character, favorites, toggleFavorite, setSelectedCharacter }) {

  const isFavorite = favorites.some(
    (fav) => fav.id === character.id
  );

  return (
    <div 
      className="card"
      onClick={() => setSelectedCharacter(character)}
    >
      <img src={character.image} alt={character.name} />

      <div className="card-info">
        <h3>{character.name}</h3>

        <p>
          {character.status} - {character.species}
        </p>

        <button
          className="fav-btn"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(character);
          }}
        >
          {isFavorite ? "★ Quitar" : "☆ Favorito"}
        </button>
      </div>
    </div>
  );
}

export default CharacterCard;