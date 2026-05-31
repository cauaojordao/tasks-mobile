import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';


const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export interface User {
  id: number;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  
  setAuth: (token: string, user: User) => Promise<void>;
  
  logout: () => Promise<void>;
  
  loadStoredAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  setAuth: async (token, user) => {
    
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
    
    set({ token, user });
  },

  logout: async () => {
    
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_KEY);
    
    set({ token: null, user: null });
  },

  loadStoredAuth: async () => {
    const token = await SecureStore.getItemAsync(TOKEN_KEY);
    const userStr = await SecureStore.getItemAsync(USER_KEY);

    if (token && userStr) {
      set({ token, user: JSON.parse(userStr) });
    }
  },
}));
