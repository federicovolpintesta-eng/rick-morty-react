function Filters({ setStatus, setPage }) {
  function handleChange(e) {
    setStatus(e.target.value);
    setPage(1);
  }

  return (
    <select onChange={handleChange} className="filter">
      <option value="">Todos</option>
      <option value="alive">Alive</option>
      <option value="dead">Dead</option>
      <option value="unknown">Unknown</option>
    </select>
  );
}

export default Filters;