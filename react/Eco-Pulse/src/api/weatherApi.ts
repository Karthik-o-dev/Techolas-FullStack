import type { WeatherResponse } from "../types/weather";
import { weatherApi } from "./axios";

export const getWeather = async (latitude: number, longitude: number): Promise<WeatherResponse> => {
    const response = await weatherApi.get<WeatherResponse>("/forecast", {
        params: {
            latitude,
            longitude,
            current: ["temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "is_day",
                "precipitation",
                "weather_code",
                "cloud_cover",
                "surface_pressure",
                "wind_speed_10m",
                "wind_direction_10m",
                "wind_gusts_10m"].join(","),

            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "precipitation_probability_max"
            ].join(","),

            forecast_days: 5,
            timezone: "auto",
            temperature_unit: "celsius",
            wind_speed_unit: "kmh",
        }
    });
    return response.data;
}