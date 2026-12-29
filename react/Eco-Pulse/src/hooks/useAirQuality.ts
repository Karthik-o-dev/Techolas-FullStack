import { useQuery } from "@tanstack/react-query";
import { getAirQuality } from "../api/airQualityApi";
import type { Location } from "../types/location";

export const useAirQuality = (location?: Location) => {
    return useQuery({
        queryKey: ["air-quality", location?.latitude, location?.longitude],
        queryFn: () => {
            if(!location){
                throw new Error("Location is not available")
            }
            return getAirQuality(
                location.latitude,
                location.longitude
            )
        },
        enabled: Boolean(location)

    });
};