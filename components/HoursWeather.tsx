import React from "react";
import { Image, ScrollView, StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";
import { HourlyWeatherResponse } from "@/src/types/weather";

export default function HoursWeather({
  hoursWeather, 
  units
}: {
  hoursWeather: HourlyWeatherResponse;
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
      <Text style={styles.title}>Hourly Forecast</Text>
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={102}
        decelerationRate="fast"
        snapToAlignment="start"
      >
        {hoursWeather.hourly.map((item) => (
          <View style={styles.hourItem} key={item.dt.toString()}>
            <Image
              source={{
                uri: `http://openweathermap.org/img/wn/${item.weather[0]?.icon}@2x.png`,
              }}
              style={styles.weatherIcon}
            />
            <Text style={styles.temp}>{Math.round(item.main.temp)}{getUnitsSymbol()}</Text>
            <Text style={styles.hour}>
              {new Date(item.dt * 1000).getHours()}:00
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  list: {
    marginBottom: 10,
  },
  listContent: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  hourItem: { alignItems: "center", marginRight: 15 },
  hour: { fontSize: 16 },
  temp: { fontSize: 16, fontWeight: "bold" },
  weatherIcon: { width: 50, height: 50 },
});
