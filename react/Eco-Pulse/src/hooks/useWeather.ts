import { useQuery } from "@tanstack/react-query"
import { getWeather } from "../api/weatherApi"

export const useWeather = (latitude: number, longitude: number)=>{
    return useQuery({
        queryKey: ["weather", latitude, longitude],
        queryFn: ()=> getWeather(latitude,longitude),
        enabled: Number.isFinite(latitude) && Number.isFinite(longitude)
    })
}