import { useQuery } from "@tanstack/react-query";
import { getAirQuality } from "../api/airQualityApi";

export const useAirQuality = (
    latitude: number,
    longitude: number
) => {
    return useQuery({
        queryKey: ["air-quality", latitude, longitude],
        queryFn: () => getAirQuality(latitude, longitude),
        enabled:
            Number.isFinite(latitude) &&
            Number.isFinite(longitude),

    });
};