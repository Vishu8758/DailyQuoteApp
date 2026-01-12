import AsyncStorage from '@react-native-async-storage/async-storage';
import { Quote } from '../data/quotes';

const FAVORITES_KEY = '@daily_quote_favorites';

export const getFavorites = async (): Promise<Quote[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(FAVORITES_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Error reading favorites', e);
        return [];
    }
};

export const saveFavorites = async (favorites: Quote[]) => {
    try {
        const jsonValue = JSON.stringify(favorites);
        await AsyncStorage.setItem(FAVORITES_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving favorites', e);
    }
};

export const toggleFavorite = async (quote: Quote): Promise<Quote[]> => {
    const currentFavorites = await getFavorites();
    const index = currentFavorites.findIndex((q) => q.id === quote.id);

    let newFavorites;
    if (index >= 0) {
        newFavorites = currentFavorites.filter((q) => q.id !== quote.id);
    } else {
        newFavorites = [...currentFavorites, quote];
    }

    await saveFavorites(newFavorites);
    return newFavorites;
};
