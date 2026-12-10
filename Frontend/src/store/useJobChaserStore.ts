import { create } from 'zustand';
import type { AuthUser } from '../interfaces';
import {
  filterReducer,
  initialFilterState,
  type FilterAction,
  type JobFilters,
} from '../state/filterReducer';

const TOKEN_STORAGE_KEY = 'jobchaser_token';
const USER_STORAGE_KEY = 'jobchaser_user';
const FAVORITES_STORAGE_KEY = 'jobchaser_favorites';

function readStoredToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

function readStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

function readStoredFavorites(): number[] {
  const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is number => typeof id === 'number')
      : [];
  } catch {
    return [];
  }
}

interface JobChaserState {
  user: AuthUser | null;
  token: string | null;
  filters: JobFilters;
  favoriteJobIds: number[];
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
  setFilters: (filters: JobFilters) => void;
  dispatchFilter: (action: FilterAction) => void;
  toggleFavorite: (jobId: number) => void;
}

export const useJobChaserStore = create<JobChaserState>((set) => ({
  user: readStoredUser(),
  token: readStoredToken(),
  filters: initialFilterState,
  favoriteJobIds: readStoredFavorites(),

  setAuth: (token, user) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    set({ token, user });
  },

  logout: () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    set({ token: null, user: null });
  },

  setFilters: (filters) => {
    set({ filters });
  },

  dispatchFilter: (action) => {
    set((state) => ({
      filters: filterReducer(state.filters, action),
    }));
  },

  toggleFavorite: (jobId) => {
    set((state) => {
      const exists = state.favoriteJobIds.includes(jobId);
      const nextFavorites = exists
        ? state.favoriteJobIds.filter((id) => id !== jobId)
        : [...state.favoriteJobIds, jobId];

      localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(nextFavorites)
      );
      return { favoriteJobIds: nextFavorites };
    });
  },
}));
