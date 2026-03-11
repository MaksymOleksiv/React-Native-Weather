import React from "react";
import { Image, ScrollView, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import { DailyForecastResponse } from "@/src/types/weather";

export default function DailyWeather({
  dailyWeather,
  units,
}: {
  dailyWeather: DailyForecastResponse;
  units: string;
}) {
  const getUnitsSymbol = () => {
    switch (units) {
      case "metric":
        return "°C";
      case "imperial":
        return "°F";
      default:
        return "°C";
    }
  };
  return (
    <View style={styles.container}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        Daily Weather Forecast
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dailyWeather.daily.map((item) => (
          <View key={item.dt} style={styles.card}>
            <Text style={styles.day}>{item.dayName}</Text>
            <Image
              source={{
                uri: `http://openweathermap.org/img/wn/${item.icon}.png`,
              }}
              style={styles.icon}
            />
            <Text style={styles.temp}>{item.temp}{getUnitsSymbol()}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    alignItems: "center",
  },
  day: { fontSize: 16, fontWeight: "bold" },
  icon: { width: 50, height: 50 },
  temp: { fontSize: 16 },
  description: { fontSize: 14, color: "#666" },
});
