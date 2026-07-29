import { create } from 'zustand';
import { User } from '../../../services/mock/auth.api';
import { localStorageService } from '../../../services/mock/localStorage';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setSession: (token: string, user: User) => void;
  clearSession: () => void;
  updateUser: (userUpdates: Partial<User>) => void;
}

const STORAGE_KEYS = {
  TOKEN: 'dineflow_session_token',
  USER: 'dineflow_session_user',
};

// Initial state, retrieving from localStorage if available
const getInitialState = () => {
  const token = localStorageService.get<string | null>(STORAGE_KEYS.TOKEN, null);
  const user = localStorageService.get<User | null>(STORAGE_KEYS.USER, null);

  return {
    token,
    user,
    isAuthenticated: !!token && !!user,
  };
};

export const useAuthStore = create<AuthState>((set) => ({
  ...getInitialState(),

  setSession: (token: string, user: User) => {
    localStorageService.set(STORAGE_KEYS.TOKEN, token);
    localStorageService.set(STORAGE_KEYS.USER, user);
    set({ token, user, isAuthenticated: true });
  },

  clearSession: () => {
    localStorageService.remove(STORAGE_KEYS.TOKEN);
    localStorageService.remove(STORAGE_KEYS.USER);
    set({ token: null, user: null, isAuthenticated: false });
  },

  updateUser: (userUpdates: Partial<User>) => {
    set((state) => {
      if (!state.user) return state;
      const updatedUser = { ...state.user, ...userUpdates };
      localStorageService.set(STORAGE_KEYS.USER, updatedUser);
      return { user: updatedUser };
    });
  },
}));
