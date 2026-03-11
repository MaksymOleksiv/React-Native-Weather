import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@weather_favorites';

export const favoritesService = {
  getFavorites: async (): Promise<string[]> => {
    const data = await AsyncStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  addFavorite: async (city: string) => {
    const favorites = await favoritesService.getFavorites();
    if (!favorites.includes(city)) {
      const updated = [...favorites, city];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    }
  },

  removeFavorite: async (city: string) => {
    const favorites = await favoritesService.getFavorites();
    const updated = favorites.filter(fav => fav !== city);
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  },

  toggleFavorite: async (city: string) => {
    const favorites = await favoritesService.getFavorites();
    if (favorites.includes(city)) {
      await favoritesService.removeFavorite(city);
      return false;
    } else {
      await favoritesService.addFavorite(city);
      return true;
    }
  }
};