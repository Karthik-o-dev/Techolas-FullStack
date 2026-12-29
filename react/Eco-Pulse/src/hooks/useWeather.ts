import { useQuery } from "@tanstack/react-query"
import { getWeather } from "../api/weatherApi"
import type { Location } from "../types/location"

export const useWeather = (location?: Location) => {
    return useQuery({
        queryKey: ["weather", location?.latitude, location?.longitude],
        queryFn: () => {
            if (!location) {
                throw new Error("Location is not found")
            }
            return getWeather(location.latitude, location.longitude)},
            enabled: Boolean(location)
        });
};