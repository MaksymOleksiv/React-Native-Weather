import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSettings } from "@/app/context/SettingsContext";
import { ChevronRight, MapPin, Thermometer, Wind } from "lucide-react-native";
import * as Location from "expo-location";
import { fetchCityNameByCoords } from "@/src/services/weatherService";
import { favoritesService } from "@/src/services/favoritesService";
import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const { units, setUnits, windSpeedUnit, setWindSpeedUnit } = useSettings();
  const router = useRouter();
  const [isLocating, setIsLocating] = React.useState(false);

  const handleUseMyLocation = async () => {
    setIsLocating(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Please allow location access in your device settings.",
        );
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const cityName = await fetchCityNameByCoords(latitude, longitude);

      await favoritesService.addFavorite(cityName);

      router.push({
        pathname: "/",
        params: { city: cityName },
      });
    } catch (error) {
      Alert.alert("Error", "Failed to determine location.");
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Measurement Units</Text>

        <View style={styles.row}>
          <View style={styles.rowLabel}>
            <Thermometer size={20} color="#007AFF" />
            <Text style={styles.rowText}>Temperature (°F)</Text>
          </View>
          <Switch
            value={units === "imperial"}
            onValueChange={(val) => setUnits(val ? "imperial" : "metric")}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.rowLabel}>
            <Wind size={20} color="#007AFF" />
            <Text style={styles.rowText}>Wind (km/h)</Text>
          </View>
          <Switch
            value={windSpeedUnit === "km/h"}
            onValueChange={(val) => setWindSpeedUnit(val ? "km/h" : "m/s")}
          />
        </View>
      </View>
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.row}
          onPress={handleUseMyLocation}
          disabled={isLocating}
        >
          <View style={styles.rowLabel}>
            <MapPin size={20} color="#FF9500" />
            <Text style={styles.rowText}>Використати мою локацію</Text>
          </View>
          {isLocating ? (
            <ActivityIndicator size="small" color="#FF9500" />
          ) : (
            <ChevronRight color="#ccc" size={20} />
          )}
        </TouchableOpacity>
      </View>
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
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 30 },
  section: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 25,
    overflow: "hidden",
  },
  sectionTitle: {
    fontSize: 13,
    color: "#8E8E93",
    textTransform: "uppercase",
    marginBottom: 8,
    marginLeft: 4,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C6C6C8",
  },
  rowLabel: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: 17 },
  versionText: { color: "#8E8E93", fontSize: 17 },
});
