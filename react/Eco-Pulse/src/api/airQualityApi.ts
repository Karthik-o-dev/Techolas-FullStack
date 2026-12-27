import type { AirQualityResponse } from "../types/airQuality";
import { airQualityApi } from "./axios";

export const getAirQuality = async (latitude: number, longitude: number): Promise<AirQualityResponse> => {
    const response = await airQualityApi.get("/air-quality",
        {
            params: {
                latitude,
                longitude,

                current: [
                    "us_aqi",
                    "european_aqi",
                    "pm2_5",
                    "pm10",
                    "nitrogen_dioxide",
                    "carbon_monoxide",
                ].join(","),

                hourly: [
                    "us_aqi",
                    "pm2_5",
                    "pm10",
                    "nitrogen_dioxide",
                    "carbon_monoxide",
                ].join(","),

                forecast_days: 5,
                timezone: "auto",
            }
        }
    )
    return response.data;
}