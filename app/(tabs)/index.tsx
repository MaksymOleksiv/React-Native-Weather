import CurrentWeather from "@/components/CurrentWeather";
import HoursWeather from "@/components/HoursWeather";
import DailyWeather from "@/components/DailyWeather";
import {
  fetchWeatherByCity,
  getTodayHourlyForecast,
  getFiveDayForecast,
} from "@/src/services/weatherService";
import {
  WeatherResponse,
  HourlyWeatherResponse,
  DailyForecastResponse,
} from "@/src/types/weather";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { favoritesService } from "@/src/services/favoritesService";
import { Star } from "lucide-react-native";
import { useLocalSearchParams } from "expo-router";
import { useSettings } from "@/app/context/SettingsContext";

export default function WeatherScreen() {
  const params = useLocalSearchParams();
  const { city: paramCity } = params;

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [hoursWeather, setHoursWeather] =
    useState<HourlyWeatherResponse | null>(null);
  const [dailyWeather, setDailyWeather] =
    useState<DailyForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const { units, windSpeedUnit } = useSettings();

  useEffect(() => {
    if (paramCity) {
      setCity(paramCity as string);
      handleSearch(paramCity as string);
    }
  }, [paramCity]);

  const handleSearch = async (targetCity: string) => {
    const cityToSearch = targetCity.trim();
    if (!cityToSearch) return;
    checkIfFavorite(cityToSearch);
    setLoading(true);
    try {
      const data = await fetchWeatherByCity(cityToSearch, units);
      setWeather(data);
      const hourlyData = await getTodayHourlyForecast(cityToSearch, units);
      setHoursWeather(hourlyData);
      const dailyData = await getFiveDayForecast(cityToSearch, units);
      setDailyWeather(dailyData);
      Keyboard.dismiss();
    } catch (error) {
      Alert.alert("Error", "Failed to fetch weather data. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorites = async () => {
    if (weather?.name) {
      try {
        const result = await favoritesService.toggleFavorite(weather.name);
        if (result) {
          setIsFavorite(true);
        } else {
          setIsFavorite(false);
        }
      } catch (error) {
        Alert.alert("Error", "Failed to save city.");
      }
    }
  };

  const checkIfFavorite = async (cityName: string) => {
    const favorites = await favoritesService.getFavorites();
    setIsFavorite(favorites.includes(cityName));
  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <TextInput
          style={styles.input}
          placeholder="Enter city (e.g. Kyiv)"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={() => handleSearch(city)}
        />
        <TouchableOpacity
          onPress={handleToggleFavorites}
          style={styles.starButton}
        >
          <Star
            size={28}
            color="#FFD700"
            fill={isFavorite ? "#FFD700" : "none"}
          />
        </TouchableOpacity>
      </View>

      {weather && dailyWeather && hoursWeather && !loading && (
        <>
          <CurrentWeather
            weather={weather}
            units={units}
            windSpeedUnit={windSpeedUnit}
          />
          <HoursWeather hoursWeather={hoursWeather} units={units} />
          <DailyWeather dailyWeather={dailyWeather} units={units} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    gap: 10,
  },
  cityName: { fontSize: 32, fontWeight: "bold" },
  starButton: { padding: 5 },
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingLeft: 15,
    width: "90%",
  },
});
