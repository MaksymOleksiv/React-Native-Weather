import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { favoritesService } from "../../src/services/favoritesService";
import { Trash2, ChevronRight } from "lucide-react-native";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const isFocused = useIsFocused();
  const router = useRouter();

  useEffect(() => {
    if (isFocused) loadFavorites();
  }, [isFocused]);

  const loadFavorites = async () => {
    const data = await favoritesService.getFavorites();
    setFavorites(data);
  };

  const deleteFavorite = async (city: string) => {
    await favoritesService.removeFavorite(city);
    loadFavorites();
  };

  const handleCityPress = (cityName: string) => {
    router.push({
      pathname: "/",
      params: { city: cityName },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cities</Text>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            The list is empty. Add a city on the main screen.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.cityInfo}
                onPress={() => handleCityPress(item)}
              >
                <Text style={styles.cityName}>{item}</Text>
                <ChevronRight color="#ccc" size={20} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => deleteFavorite(item)}
                style={styles.deleteBtn}
              >
                <Trash2 color="#FF3B30" size={20} />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cityInfo: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cityName: { fontSize: 18, fontWeight: "500" },
  deleteBtn: { marginLeft: 15, padding: 5 },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { textAlign: "center", color: "#8E8E93", fontSize: 16 },
});
