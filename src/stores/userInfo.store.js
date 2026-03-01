import { create } from 'zustand';

const useUserInfoStore = create((set) => ({
  info: null,
  setInfo: (newInfo) => set({ info: newInfo }),
}));

export default useUserInfoStore;