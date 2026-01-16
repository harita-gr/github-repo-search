import { FaSearch } from "react-icons/fa";

import "./SearchBar.css";

/**
 * SearchBar component for entering search queries.
 *
 * @param query - The current search query string
 * @param onQueryChange - Callback function when the query changes
 * @param onSearch - Callback function when the search is submitted
 * @param loading - Indicates if a search is currently in progress
 *
 */

type SearchBarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
  loading: boolean;
};

const SearchBar = ({
  query,
  onQueryChange,
  onSearch,
  loading,
}: SearchBarProps) => {
  return (
    <form
      className="search-bar-container"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <FaSearch id="search-icon" />
      <input
        type="text"
        value={query}
        className="search-input"
        placeholder="Search for repositories..."
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <button
        className="search-button"
        type="submit"
        disabled={!query.trim() || loading}
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
