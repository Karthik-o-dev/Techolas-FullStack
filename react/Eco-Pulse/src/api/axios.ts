import axios from "axios";

export const geocodingApi = axios.create({
    baseURL: "https://geocoding-api.open-meteo.com/v1",
    timeout: 10000
});

export const weatherApi = axios.create({
    baseURL: "https://api.open-meteo.com/v1",
    timeout: 10000
});

export const airQualityApi = axios.create({
    baseURL: "https://air-quality-api.open-meteo.com/v1",
    timeout: 10000
})