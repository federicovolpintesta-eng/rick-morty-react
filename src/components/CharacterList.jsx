import CharacterCard from "./CharacterCard";

function CharacterList({ characters, favorites, toggleFavorite, setSelectedCharacter }) {

  if (!characters || characters.length === 0) {
    return <p>No hay personajes para mostrar</p>;
  }

  return (
    <div className="grid">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          setSelectedCharacter={setSelectedCharacter}
        />
      ))}
    </div>
  );
}

export default CharacterList;