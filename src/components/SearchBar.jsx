function SearchBar({ setName, setPage }) {
  function handleChange(e) {
    setName(e.target.value);
    setPage(1);
  }

  return (
    <input
      type="text"
      placeholder="Buscar personaje..."
      onChange={handleChange}
      className="search"
    />
  );
}

export default SearchBar;