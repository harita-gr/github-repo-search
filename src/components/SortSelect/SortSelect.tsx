import "./SortSelect.css";

import type { SortOption } from "../../types/sort";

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
