import type { Hero } from "@/interfaces/hero.interface";
import { createContext, useEffect, useState, type PropsWithChildren } from "react";

interface FavoriteHeroContext {
    favorites: Hero[];
    favoriteCount: number;

    isFavorite: (hero: Hero) => boolean;
    toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);

const getFavoritesFromLocalStorage = () => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
}

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {

    const [favorites, setFavorites] = useState<Hero[]>(
        getFavoritesFromLocalStorage()
    );

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (hero: Hero) => {
        const favoriteExist = favorites.find((favorite) => favorite.id === hero.id);
        if (favoriteExist) {
            const newFavorites = favorites.filter(favorite => favorite.id !== hero.id);
            setFavorites(newFavorites);
            return;
        }
        setFavorites([...favorites, hero]);
    }

    const isFavorite = (hero: Hero) => {
        return favorites.some(favorite => favorite.id === hero.id);
    }

    return (
        <FavoriteHeroContext value={
            {
                favoriteCount: favorites.length,
                favorites: favorites,
                isFavorite: isFavorite,
                toggleFavorite: toggleFavorite
            }
        }>
            {children}
        </FavoriteHeroContext>
    )
}
