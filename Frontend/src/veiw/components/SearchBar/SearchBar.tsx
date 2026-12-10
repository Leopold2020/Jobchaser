import './SearchBar.css';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({ searchTerm, onSearchChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="job-search" className="search-bar__label">
        Sök jobb
      </label>
      <div className="search-bar__controls">
        <input
          id="job-search"
          type="search"
          className="search-bar__input"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filtrera på titel, företag eller ort…"
        />
        {searchTerm && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => onSearchChange('')}
          >
            Rensa
          </button>
        )}
      </div>
    </div>
  );
}
