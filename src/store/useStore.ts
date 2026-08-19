import { create } from 'zustand';

interface StoreState {
  mapVisible: boolean;
  toggleMap: () => void;
}

export const useStore = create<StoreState>((set) => ({
  mapVisible: false,
  toggleMap: () => set((state) => ({ mapVisible: !state.mapVisible })),
}));
