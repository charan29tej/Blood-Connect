export default function Pagination({ currentPage, totalPages, onPageClick }) {
  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination" role="navigation" aria-label="Page navigation">
      <button
        className="page-btn"
        id="prev-btn"
        disabled={currentPage === 1}
        aria-label="Previous page"
        onClick={() => onPageClick(currentPage - 1)}
      >
        ‹
      </button>

      {pageNumbers.map(n => (
        <button
          key={n}
          className={`page-btn ${n === currentPage ? 'active' : ''}`}
          onClick={() => onPageClick(n)}
        >
          {n}
        </button>
      ))}

      <button
        className="page-btn"
        id="next-btn"
        disabled={currentPage === totalPages}
        aria-label="Next page"
        onClick={() => onPageClick(currentPage + 1)}
      >
        ›
      </button>
    </div>
  );
}
