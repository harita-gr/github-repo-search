import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "./Pagination.css";

/**
 * Pagination component for navigating through pages of results.
 *
 * @param currentPage - The current active page number
 * @param totalPages - The total number of pages available
 * @param onPageChange - Callback function when a page is changed
 */

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  return (
    <div className="pagination">
      <button
        className="nav-btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <FaChevronLeft />
        <span>Previous</span>
      </button>

      <span className="page-info">
        Page <strong>{currentPage}</strong> of {totalPages}
      </span>

      <button
        className="nav-btn"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <span>Next</span>
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
