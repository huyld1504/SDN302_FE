import { create } from 'zustand';
import { authApi } from '../api/auth.api';

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,

  get isAuthenticated() {
    return !!get().token;
  },

  get isAdmin() {
    return get().user?.role === 'admin';
  },

  login: async (credentials) => {
    const res = await authApi.login(credentials);
    const { user, token } = res.data.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, token });
    return res.data;
  },

  register: async (credentials) => {
    const res = await authApi.register(credentials);
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },

  fetchProfile: async () => {
    try {
      const res = await authApi.getProfile();
      const user = res.data.data;
      localStorage.setItem('user', JSON.stringify(user));
      set({ user });
      return user;
    } catch {
      get().logout();
      return null;
    }
  },

  initAuth: async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await get().fetchProfile();
    }
  },
}));

export default useAuthStore;
