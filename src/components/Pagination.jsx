function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Anterior
      </button>

      <span>Página {page}</span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Siguiente
      </button>
    </div>
  );
}

export default Pagination;