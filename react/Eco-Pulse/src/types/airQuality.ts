export interface CurrentAirQuality {
  time: string;
  interval: number;
  us_aqi: number;
  european_aqi: number;
  pm2_5: number;
  pm10: number;
  nitrogen_dioxide: number;
  carbon_monoxide: number;
}

export interface HourlyAirQuality {
  time: string[];
  us_aqi: number[];
  pm2_5: number[];
  pm10: number[];
  nitrogen_dioxide: number[];
  carbon_monoxide: number[];
}

export interface AirQualityResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: CurrentAirQuality;
  hourly: HourlyAirQuality;
}
