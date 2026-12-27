import type { GeocodingResponse, Location } from "../types/location";
import { geocodingApi } from "./axios";

export const searchLocations = async (city: string): Promise<Location[]> => {
    const response = await geocodingApi.get<GeocodingResponse>("/search", { params: { name: city, count: 5, language: "en", format: "json" } });
    return response.data.results ?? [];
}