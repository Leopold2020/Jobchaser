export interface JobFilters {
  text: string;
  location: string;
  role: string;
  contract: string;
  onlyFavorites: boolean;
}

export type FilterAction =
  | { type: 'SET_TEXT_FILTER'; payload: string }
  | { type: 'SET_LOCATION'; payload: string }
  | { type: 'SET_ROLE'; payload: string }
  | { type: 'SET_CONTRACT'; payload: string }
  | { type: 'TOGGLE_FAVORITES_ONLY' }
  | { type: 'CLEAR_FILTERS' };

export const initialFilterState: JobFilters = {
  text: '',
  location: '',
  role: '',
  contract: '',
  onlyFavorites: false,
};

export function filterReducer(
  state: JobFilters,
  action: FilterAction
): JobFilters {
  switch (action.type) {
    case 'SET_TEXT_FILTER':
      return { ...state, text: action.payload };
    case 'SET_LOCATION':
      return { ...state, location: action.payload };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_CONTRACT':
      return { ...state, contract: action.payload };
    case 'TOGGLE_FAVORITES_ONLY':
      return { ...state, onlyFavorites: !state.onlyFavorites };
    case 'CLEAR_FILTERS':
      return initialFilterState;
    default:
      return state;
  }
}
