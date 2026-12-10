import { useEffect, useReducer } from 'react';
import { filterReducer } from '../../../state/filterReducer';
import { useJobChaserStore } from '../../../store/useJobChaserStore';
import './FilterPanel.css';

interface FilterPanelProps {
  locations: string[];
  roles: string[];
  contracts: string[];
  favoritesCount: number;
}

export default function FilterPanel({
  locations,
  roles,
  contracts,
  favoritesCount,
}: FilterPanelProps) {
  const storeFilters = useJobChaserStore((state) => state.filters);
  const setStoreFilters = useJobChaserStore((state) => state.setFilters);

  const [filters, dispatch] = useReducer(filterReducer, storeFilters);

  useEffect(() => {
    setStoreFilters(filters);
  }, [filters, setStoreFilters]);

  const hasActiveFilters =
    Boolean(filters.text) ||
    Boolean(filters.location) ||
    Boolean(filters.role) ||
    Boolean(filters.contract) ||
    filters.onlyFavorites;

  return (
    <section className="filter-panel" aria-label="Filtrera jobb">
      <div className="filter-panel__header">
        <h2 className="filter-panel__title">Filtrera jobb</h2>
        <button
          type="button"
          className="filter-panel__clear"
          onClick={() => dispatch({ type: 'CLEAR_FILTERS' })}
          disabled={!hasActiveFilters}
        >
          Rensa filter
        </button>
      </div>

      <div className="filter-panel__grid">
        <div className="filter-panel__field">
          <label htmlFor="filter-text" className="filter-panel__label">
            Fritext
          </label>
          <input
            id="filter-text"
            type="search"
            className="filter-panel__input"
            value={filters.text}
            onChange={(e) =>
              dispatch({ type: 'SET_TEXT_FILTER', payload: e.target.value })
            }
            placeholder="Titel, företag eller teknik…"
          />
        </div>

        <div className="filter-panel__field">
          <label htmlFor="filter-location" className="filter-panel__label">
            Ort
          </label>
          <select
            id="filter-location"
            className="filter-panel__input"
            value={filters.location}
            onChange={(e) =>
              dispatch({ type: 'SET_LOCATION', payload: e.target.value })
            }
          >
            <option value="">Alla orter</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-panel__field">
          <label htmlFor="filter-role" className="filter-panel__label">
            Kategori
          </label>
          <select
            id="filter-role"
            className="filter-panel__input"
            value={filters.role}
            onChange={(e) =>
              dispatch({ type: 'SET_ROLE', payload: e.target.value })
            }
          >
            <option value="">Alla kategorier</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-panel__field">
          <label htmlFor="filter-contract" className="filter-panel__label">
            Anställningsform
          </label>
          <select
            id="filter-contract"
            className="filter-panel__input"
            value={filters.contract}
            onChange={(e) =>
              dispatch({ type: 'SET_CONTRACT', payload: e.target.value })
            }
          >
            <option value="">Alla anställningsformer</option>
            {contracts.map((contract) => (
              <option key={contract} value={contract}>
                {contract}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-panel__footer">
        <label className="filter-panel__checkbox-label">
          <input
            type="checkbox"
            className="filter-panel__checkbox"
            checked={filters.onlyFavorites}
            onChange={() => dispatch({ type: 'TOGGLE_FAVORITES_ONLY' })}
          />
          <span>Visa endast favoriter ({favoritesCount})</span>
        </label>
      </div>
    </section>
  );
}
