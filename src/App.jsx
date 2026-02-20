import { useEffect, useState } from "react";
import { fetchCharacters } from "./services/api";
import CharacterList from "./components/CharacterList";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";
import CharacterDetail from "./components/CharacterDetail";
import "./index.css";


function App() {
  const [characters, setCharacters] = useState([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchCharacters(name, status, page);

        setCharacters(data.results);
        setInfo(data.info);
      } catch {
        setError("No se encontraron resultados");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [name, status, page]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(character) {
    const exists = favorites.find(fav => fav.id === character.id);

    if (exists) {
      setFavorites(favorites.filter(fav => fav.id !== character.id));
    } else {
      setFavorites([...favorites, character]);
    }
  }

  return (
    <div className="app">
      <h1>Rick & Morty Explorer</h1>

      <div className="top-bar">
        <button
          className="toggle-btn"
          onClick={() => setShowFavorites(!showFavorites)}
        >
          {showFavorites ? "Ver Todos" : "Ver Favoritos"}
        </button>

        <span className="fav-count">
          ⭐ {favorites.length}
        </span>
      </div>

      {!showFavorites && (
        <>
          <SearchBar setName={setName} setPage={setPage} />
          <Filters setStatus={setStatus} setPage={setPage} />
        </>
      )}

      {loading && <p className="loading">Cargando...</p>}
      {error && <p className="error">{error}</p>}

      <CharacterList
        characters={showFavorites ? favorites : characters}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        setSelectedCharacter={setSelectedCharacter}
      />

      {!showFavorites && info && (
        <Pagination
          page={page}
          setPage={setPage}
          totalPages={info.pages}
        />
      )}

      {selectedCharacter && (
        <CharacterDetail
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}

export default App;