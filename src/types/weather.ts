export interface WeatherResponse {
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  name: string;
  dt: number;
  wind: {
    speed: number;
    deg: number;
  };
  hourly?: Array<{
    dt: number;
    temp: number;
    weather: Array<{ icon: string }>;
  }>;
  daily?: Array<{
    dt: number;
    temp: {
      day: number;
    };
    weather: Array<{ icon: string }>;
  }>;
}

export interface HourlyItem {
  dt: number;
  main: {
    temp: number;
  };
  weather: Array<{
    icon: string;
    description: string;
  }>;
}

export interface HourlyWeatherResponse {
  hourly: HourlyItem[];
}

export interface DailyWeatherItem {
  dt: number;
  temp: number;
  description: string;
  icon: string;
  dayName: string; 
}

export interface DailyForecastResponse {
  daily: DailyWeatherItem[];
}
