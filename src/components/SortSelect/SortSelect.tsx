import "./SortSelect.css";

import type { SortOption } from "../../types/sort";

/**
 * Props for the SortSelect component.
 *
 * @param value - The current sort option value
 * @param onChange - Callback function when the sort option changes
 */

type SortSelectProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

const SortSelect = ({ value, onChange }: SortSelectProps) => {
  return (
    <div className="sort-select-container">
      <p>Sort by:</p>
      <select
        className="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
      >
        <option value="stars">⭐ Most stars</option>
        <option value="forks">🍴 Most forks (A–Z)</option>
        <option value="updated">🕒 Recently updated</option>
      </select>
    </div>
  );
};

export default SortSelect;
