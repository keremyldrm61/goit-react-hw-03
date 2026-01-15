import css from "./SearchBox.module.css";

export default function SearchBox({ filter, onFilterChange }) {
  return (
    <div className={css.searchContainer}>
      <label htmlFor="search" className={css.label}>
        Find contacts by name
      </label>
      <input
        type="text"
        id="search"
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
        className={css.input}
        placeholder="Enter name..."
      />
    </div>
  );
}
