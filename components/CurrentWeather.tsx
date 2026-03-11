import React from "react";
import { StyleSheet, Image } from "react-native";

import { Text, View } from "@/components/Themed";
import { WeatherResponse } from "@/src/types/weather";

export default function CurrentWeather({
  weather,
  units,
  windSpeedUnit,
}: {
  weather: WeatherResponse;
  units: string;
  windSpeedUnit: string;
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
  const displayWindSpeed = (speed: number) => {
    if (windSpeedUnit === "km/h") {
      return (speed * 3.6).toFixed(1) + " км/год";
    }
    return speed + " м/с";
  };
  return (
    <View style={styles.result}>
      <Image
        source={{
          uri: `http://openweathermap.org/img/wn/${weather.weather[0]?.icon}@2x.png`,
        }}
        style={styles.weatherIcon}
      />
      <Text style={styles.cityName}>{weather.name}</Text>

      <Text style={styles.temp}>
        {Math.round(weather.main.temp)}
        {getUnitsSymbol()}
      </Text>
      <Text style={styles.desc}>{weather.weather[0]?.description}</Text>
      <Text style={styles.wind}>
        Wind: {displayWindSpeed(weather.wind.speed)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  result: {
    alignItems: "center",
    marginTop: 20,
  },
  weatherIcon: {
    width: 70,
    height: 70,
  },
  cityName: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },
  temp: {
    fontSize: 38,
    fontWeight: "bold",
    marginTop: 10,
  },
  desc: {
    fontSize: 20,
    color: "#555",
    marginTop: 5,
  },
  wind: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },
});
