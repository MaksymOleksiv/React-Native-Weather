import axios from "axios";
import {
  DailyForecastResponse,
  HourlyWeatherResponse,
  WeatherResponse,
} from "../types/weather";

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;
const GEO_URL = process.env.EXPO_PUBLIC_GEO_URL;

export const fetchGeoByCity = async (city: string) => {
  const url = `${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`;
  const res = await axios.get(url);

  if (res.data.length === 0) throw new Error("City not found");

  return res.data[0];
};

export const fetchWeatherByCity = async (
  city: string,
  units: string = "metric",
): Promise<WeatherResponse> => {
  const { lat, lon, name } = await fetchGeoByCity(city);

  const weatherUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
  const weatherRes = await axios.get<WeatherResponse>(weatherUrl);
  return {
    ...weatherRes.data,
    name,
  };
};

export const getTodayHourlyForecast = async (
  city: string,
  units: string = "metric",
): Promise<HourlyWeatherResponse> => {
  try {
    const { lat, lon, name } = await fetchGeoByCity(city);
    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    const response = await axios.get(url);

    const next24Hours = response.data.list.slice(0, 8);

    return {
      hourly: next24Hours.map((item: any) => ({
        dt: item.dt,
        main: {
          temp: item.main.temp,
        },
        weather: item.weather,
      })),
    };
  } catch (error) {
    throw error;
  }
};

const getDayName = (timestamp: number) => {
  const date = new Date(timestamp * 1000);
  return new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
};

export const getFiveDayForecast = async (
  city: string,
  units: string = "metric",
): Promise<DailyForecastResponse> => {
  try {
    const { lat, lon, name } = await fetchGeoByCity(city);

    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    const response = await axios.get(url);

    const dailyData = response.data.list.filter((item: any) =>
      item.dt_txt.includes("12:00:00"),
    );
    return {
      daily: dailyData.map((item: any) => ({
        dt: item.dt,
        temp: item.main.temp,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        dayName: getDayName(item.dt),
      })),
    };
  } catch (error) {
    console.error("Error fetching 5-day forecast:", error);
    throw error;
  }
};

export const fetchCityNameByCoords = async (
  lat: number,
  lon: number,
): Promise<string> => {
  const url = `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`;
  const res = await axios.get(url);
  if (!res.data[0]) throw new Error("City not found for given coordinates");
  return res.data[0].name;
};
