import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CryptoId } from "../types/crypto";

interface FavoritesState {
    favorites: CryptoId[];
    toggleFavorite: (id: CryptoId) => void;
    clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
    persist(
        (set) => ({
            favorites: [],

            toggleFavorite: (id) =>
                set((state) => ({
                    favorites: state.favorites.includes(id)
                        ? state.favorites.filter((favId) => favId !== id)
                        : [...state.favorites, id],
                })),

            clearFavorites: () => set({ favorites: [] }),
        }),
        {
            name: "cryptoprice-favorites-storage",
            partialize: (state) => ({ favorites: state.favorites }),
        }
    )
);