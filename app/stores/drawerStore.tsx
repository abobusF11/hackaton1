import { create } from 'zustand';

interface DrawerState {
    activeSection: string;
    setActiveSection: (section: string) => void;
}

export const useDrawerStore = create<DrawerState>((set) => ({
    activeSection: "Рейтинг",
    setActiveSection: (section) => set({ activeSection: section }),
}));